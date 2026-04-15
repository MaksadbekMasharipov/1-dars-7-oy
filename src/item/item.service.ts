import { Injectable, NotFoundException } from '@nestjs/common';
import { itemDto } from './dto/create-item.dto';

@Injectable()
export class ItemService {
  private Items: any = [
    {
      id: 1,
      tile: "hello"
    },
    {
      id: 2,
      title: "hi"
    }
  ]

  getItems() {
    return this.Items
  }

  addItem(dto: itemDto) {
    this.Items.push(dto)
    return "Created"
  }

  getOneItem(id : number) {
    const foundedItem = this.Items.find((item) => item.id === id)

    if (!foundedItem) throw new NotFoundException()

    return foundedItem
  }

  updateItem(id: number, dto: Partial<itemDto>){
    const foundedItem = this.Items.findIndex((item) => item.id === id)

    if (!foundedItem) throw new NotFoundException()

    this.Items[foundedItem] = dto

    return "Updated"
  }

  deleteItem(id: number){
    const foundedItem = this.Items.findIndex((item) => item.id === id)

    if (!foundedItem) throw new NotFoundException()

    this.Items.splice(foundedItem, 1)

    return "Deleted"
  }
}
