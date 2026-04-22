import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateCardDto, UpdateCardDto } from './card.dto';
import { Card } from './card.schema';

@Injectable()
export class CardService {
  constructor(@InjectModel(Card.name) private cardModel: Model<Card>) {}

  async create(createCardDto: CreateCardDto) {
    const card = new this.cardModel(createCardDto);

    try {
      await card.save();
      return card;
    } catch (_error: any) {
      throw new HttpException(
        'Could not create card',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async findAll() {
    return this.cardModel.find({ isDeleted: false }).sort({ _id: 1 });
  }

  async findOne(id: number) {
    const card = await this.cardModel.findOne({ _id: id, isDeleted: false });

    if (!card) {
      throw new HttpException('Card not found', HttpStatus.NOT_FOUND);
    }

    return card;
  }

  async update(id: number, updateCardDto: UpdateCardDto) {
    const card = await this.cardModel.findOneAndUpdate(
      { _id: id, isDeleted: false },
      updateCardDto,
      { new: true },
    );

    if (!card) {
      throw new HttpException('Card not found', HttpStatus.NOT_FOUND);
    }

    return card;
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

    return card;
  }
}
