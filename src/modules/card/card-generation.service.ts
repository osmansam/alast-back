import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import OpenAI from 'openai';
import { GenerateCardSetCardsDto } from './card-generation.dto';
import {
  getAnswerGenerationPlanByGameType,
  getAnswerOptionsByGameType,
} from './card-generation.utils';
import { CardSet } from './card-set.schema';
import { Card } from './card.schema';

type GeneratedCard = {
  content: string;
  answer: string;
};

type GeneratedCardsResponse = {
  cards: GeneratedCard[];
};

@Injectable()
export class CardGenerationService {
  constructor(
    @InjectModel(CardSet.name) private cardSetModel: Model<CardSet>,
    @InjectModel(Card.name) private cardModel: Model<Card>,
    private readonly configService: ConfigService,
  ) {}

  private getOpenAiClient() {
    const apiKey = this.configService.get<string>('OPENAI_API_KEY');

    if (!apiKey) {
      throw new HttpException(
        'Missing required env var OPENAI_API_KEY',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }

    return new OpenAI({ apiKey });
  }

  private getModelName() {
    return this.configService.get<string>('OPENAI_MODEL') ?? 'gpt-4.1-mini';
  }

  private buildResponseSchema(answer: string, count: number) {
    return {
      type: 'json_schema' as const,
      name: 'card_generation_response',
      strict: true,
      schema: {
        type: 'object',
        additionalProperties: false,
        required: ['cards'],
        properties: {
          cards: {
            type: 'array',
            minItems: count,
            maxItems: count,
            items: {
              type: 'object',
              additionalProperties: false,
              required: ['content', 'answer'],
              properties: {
                content: {
                  type: 'string',
                },
                answer: {
                  type: 'string',
                  enum: [answer],
                },
              },
            },
          },
        },
      },
    };
  }

  private async generateCardsForAnswerType(
    topic: string,
    answer: string,
    count: number,
  ) {
    const openAi = this.getOpenAiClient();
    const model = this.getModelName();

    const response = await openAi.responses.create({
      model,
      input: [
        {
          role: 'system',
          content:
            'You generate educational card prompts for a classroom game. Return only the requested JSON schema.',
        },
        {
          role: 'user',
          content: [
            `Topic: ${topic}`,
            `Answer type: ${answer}`,
            `Generate exactly ${count} cards.`,
            'Each card content should be short, clear, and directly related to the topic.',
            'The answer field must be exactly the answer type provided.',
          ].join('\n'),
        },
      ],
      text: {
        format: this.buildResponseSchema(answer, count),
      },
    });

    const parsedResponse = JSON.parse(
      response.output_text,
    ) as GeneratedCardsResponse;

    if (
      !Array.isArray(parsedResponse.cards) ||
      parsedResponse.cards.length !== count
    ) {
      throw new HttpException(
        `OpenAI returned an invalid number of cards for ${answer}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }

    return parsedResponse.cards.map((card) => ({
      content: String(card.content ?? '').trim(),
      answer,
    }));
  }

  async generateForCardSet(
    id: number,
    generateCardSetCardsDto: GenerateCardSetCardsDto,
    lang?: string,
  ) {
    const cardSet = await this.cardSetModel.findOne({
      _id: id,
      isDeleted: false,
    });

    if (!cardSet) {
      throw new HttpException('Card set not found', HttpStatus.NOT_FOUND);
    }

    const allowedAnswers = getAnswerOptionsByGameType(cardSet.game_type).map(
      (option) => option.value,
    );
    const generationPlan = getAnswerGenerationPlanByGameType(
      cardSet.game_type,
      generateCardSetCardsDto.counts,
    );

    if (!allowedAnswers.length) {
      throw new HttpException(
        'Unsupported game type for card generation',
        HttpStatus.BAD_REQUEST,
      );
    }

    if (!generationPlan.length) {
      throw new HttpException(
        'No valid answer counts were provided for this game type',
        HttpStatus.BAD_REQUEST,
      );
    }

    const generatedCards = [] as Array<{ content: string; answer: string }>;

    for (const planItem of generationPlan) {
      const cardsForAnswer = await this.generateCardsForAnswerType(
        generateCardSetCardsDto.topic,
        planItem.value,
        planItem.count,
      );

      generatedCards.push(...cardsForAnswer);
    }

    const langKey = lang || generateCardSetCardsDto.lang || 'en';

    const savedCards: Card[] = [];

    for (const card of generatedCards) {
      const savedCard = new this.cardModel({
        cardSet: cardSet._id,
        content: { [langKey]: card.content },
        answer: { [langKey]: card.answer },
      });

      savedCards.push(await savedCard.save());
    }

    return {
      cardSet,
      allowedAnswers,
      generatedCount: savedCards.length,
      cards: savedCards,
    };
  }
}
