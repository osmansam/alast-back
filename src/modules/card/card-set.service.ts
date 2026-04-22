import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateCardSetDto, UpdateCardSetDto } from './card-set.dto';
import { CardSet } from './card-set.schema';

@Injectable()
export class CardSetService {
  constructor(
    @InjectModel(CardSet.name) private cardSetModel: Model<CardSet>,
  ) {}

  async create(createCardSetDto: CreateCardSetDto) {
    const cardSet = new this.cardSetModel(createCardSetDto);

    try {
      await cardSet.save();
      return cardSet;
    } catch (_error: any) {
      throw new HttpException(
        'Could not create card set',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async findAll() {
    return this.cardSetModel.find({ isDeleted: false }).sort({ _id: 1 });
  }

  async findOne(id: number) {
    const cardSet = await this.cardSetModel.findOne({
      _id: id,
      isDeleted: false,
    });

    if (!cardSet) {
      throw new HttpException('Card set not found', HttpStatus.NOT_FOUND);
    }

    return cardSet;
  }

  async update(id: number, updateCardSetDto: UpdateCardSetDto) {
    const cardSet = await this.cardSetModel.findOneAndUpdate(
      { _id: id, isDeleted: false },
      updateCardSetDto,
      { new: true },
    );

    if (!cardSet) {
      throw new HttpException('Card set not found', HttpStatus.NOT_FOUND);
    }

    return cardSet;
  }

  async remove(id: number) {
    const cardSet = await this.cardSetModel.findOneAndUpdate(
      { _id: id, isDeleted: false },
      { isDeleted: true },
      { new: true },
    );

    if (!cardSet) {
      throw new HttpException('Card set not found', HttpStatus.NOT_FOUND);
    }

    return cardSet;
  }
}
