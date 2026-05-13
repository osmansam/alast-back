import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { GenerateCardSetCardsDto } from './card-generation.dto';
import { CardGenerationService } from './card-generation.service';
import { CreateCardSetDto, UpdateCardSetDto } from './card-set.dto';
import { CardSetService } from './card-set.service';

@Controller('card-sets')
export class CardSetController {
  constructor(
    private readonly cardSetService: CardSetService,
    private readonly cardGenerationService: CardGenerationService,
  ) {}

  @Post()
  create(@Body() createCardSetDto: CreateCardSetDto) {
    return this.cardSetService.create(createCardSetDto);
  }

  @Get()
  findAll() {
    return this.cardSetService.findAll();
  }

  @Get('/:id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.cardSetService.findOne(id);
  }

  @Patch('/:id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateCardSetDto: UpdateCardSetDto,
  ) {
    return this.cardSetService.update(id, updateCardSetDto);
  }

  @Post('/:id/generate')
  generate(
    @Param('id', ParseIntPipe) id: number,
    @Body() generateCardSetCardsDto: GenerateCardSetCardsDto,
  ) {
    return this.cardGenerationService.generateForCardSet(
      id,
      generateCardSetCardsDto,
      generateCardSetCardsDto.lang,
    );
  }

  @Delete('/:id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.cardSetService.remove(id);
  }
}
