import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import OpenAI from 'openai';
import { CardSet } from './card-set.schema';
import { CreateCardDto, UpdateCardDto } from './card.dto';
import { Card } from './card.schema';

@Injectable()
export class CardService {
  constructor(
    @InjectModel(Card.name) private cardModel: Model<Card>,
    @InjectModel(CardSet.name) private cardSetModel: Model<CardSet>,
  ) {}

  async create(createCardDto: CreateCardDto) {
    const normalize = (val: any) => {
      if (!val) return {};
      if (typeof val === 'string') return { en: String(val) };
      if (val instanceof Map) {
        const obj: Record<string, string> = {};
        for (const [k, v] of Array.from(val.entries())) obj[k] = String(v);
        return obj;
      }
      if (typeof val === 'object') return val;
      return { en: String(val) };
    };

    const payload: any = {
      ...createCardDto,
      content: normalize(createCardDto.content),
      answer: normalize(createCardDto.answer),
    };

    const card = new this.cardModel(payload);

    try {
      await card.save();
      return this.normalizeCard(card);
    } catch (_error: any) {
      throw new HttpException(
        'Could not create card',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async findAll() {
    const cards = await this.cardModel.collection
      .find({ isDeleted: false })
      .sort({ _id: 1 })
      .toArray();
    return cards.map((c) => this.normalizeCard(c));
  }

  async findOne(id: number) {
    const card = await this.cardModel.findOne({ _id: id, isDeleted: false });

    if (!card) {
      throw new HttpException('Card not found', HttpStatus.NOT_FOUND);
    }

    return this.normalizeCard(card);
  }

  async update(id: number, updateCardDto: UpdateCardDto) {
    const normalize = (val: any) => {
      if (val === undefined || val === null) return val;
      if (typeof val === 'string') return { en: String(val) };
      if (val instanceof Map) {
        const obj: Record<string, string> = {};
        for (const [k, v] of Array.from(val.entries())) obj[k] = String(v);
        return obj;
      }
      if (typeof val === 'object') return val;
      return { en: String(val) };
    };

    const updatePayload: any = { ...updateCardDto };
    if (updateCardDto.content !== undefined)
      updatePayload.content = normalize(updateCardDto.content);
    if (updateCardDto.answer !== undefined)
      updatePayload.answer = normalize(updateCardDto.answer);

    const card = await this.cardModel.findOneAndUpdate(
      { _id: id, isDeleted: false },
      updatePayload,
      { new: true },
    );

    if (!card) {
      throw new HttpException('Card not found', HttpStatus.NOT_FOUND);
    }

    return this.normalizeCard(card);
  }

  async remove(id: number) {
    const card = await this.cardModel.findOneAndUpdate(
      { _id: id, isDeleted: false },
      { isDeleted: true },
      { new: true },
    );

    if (!card) {
      throw new HttpException('Card not found', HttpStatus.NOT_FOUND);
    }

    return this.normalizeCard(card);
  }

  // Translate all cards in a set (and the set name) into the target language using OpenAI.
  // Requires OPENAI_API_KEY to be set in environment.
  async translateCardSet(cardSetId: number, targetLang: string) {
    const language = targetLang?.trim();

    if (!language) {
      throw new HttpException(
        'Target language is required',
        HttpStatus.BAD_REQUEST,
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      throw new HttpException(
        'OPENAI_API_KEY not configured',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }

    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

    const cardSet = await this.cardSetModel.findOne({
      _id: cardSetId,
      isDeleted: false,
    });
    if (!cardSet) {
      throw new HttpException('Card set not found', HttpStatus.NOT_FOUND);
    }

    const cards = await this.cardModel.collection
      .find({
        cardSet: cardSetId,
        isDeleted: false,
      })
      .toArray();

    const translateText = async (text: string) => {
      if (!text) return '';

      try {
        const prompt = `Translate the following text to ${language}. Return only the translated text with no additional commentary.\n\nText:\n${text}`;

        const res = await openai.chat.completions.create({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: 'You are a concise translator.' },
            { role: 'user', content: prompt },
          ],
          max_tokens: 1000,
        });

        const translated = res.choices?.[0]?.message?.content?.trim();
        return translated ?? '';
      } catch (err: any) {
        throw new HttpException(
          `Translation failed: ${err?.message || err}`,
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }
    };

    // translate set name
    try {
      const setNameSource =
        typeof cardSet.name === 'string'
          ? cardSet.name
          : (cardSet.name as any)['en'] ||
            Object.values(cardSet.name as any)[0] ||
            '';
      const translatedName = await translateText(setNameSource);
      // store translations in nameTranslations map (added to schema)
      // use Mongoose dot notation to set dynamic map key
      if (translatedName) {
        // @ts-ignore
        cardSet.set(`nameTranslations.${language}`, translatedName);
        await cardSet.save();
      }
    } catch (err) {
      // continue translating cards even if set name translation fails
    }

    // translate each card's content and answer
    for (const card of cards) {
      const getSource = (val: any) => {
        if (!val) return '';
        if (typeof val === 'string') return val;
        if (val instanceof Map) {
          return val.get('en') || Array.from(val.values())[0] || '';
        }
        if (typeof val === 'object') {
          return val['en'] || Object.values(val)[0] || '';
        }
        return String(val);
      };

      const sourceContent = getSource(card.content);
      const sourceAnswer = getSource(card.answer);

      const [translatedContent, translatedAnswer] = await Promise.all([
        translateText(sourceContent),
        translateText(sourceAnswer),
      ]);

      const update: Record<string, string> = {};

      if (translatedContent) {
        update[`content.${language}`] = translatedContent;
      }
      if (translatedAnswer) {
        update[`answer.${language}`] = translatedAnswer;
      }

      if (Object.keys(update).length) {
        await this.cardModel.collection.updateOne(
          { _id: card._id },
          { $set: update },
        );
      }
    }

    return { success: true, translatedCards: cards.length };
  }

  private normalizeCard(cardDoc: any) {
    // If already a plain object, clone it
    const obj = cardDoc.toObject
      ? cardDoc.toObject({ getters: true })
      : { ...cardDoc };

    const toPlain = (val: any) => {
      if (!val) return {};
      if (val instanceof Map) return Object.fromEntries(val);
      if (typeof val === 'object' && !Array.isArray(val)) return val;
      return { en: String(val) };
    };

    obj.content = toPlain(obj.content);
    obj.answer = toPlain(obj.answer);

    return obj;
  }
}
