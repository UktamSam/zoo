import { Body, Controller, Get, Param, Post, Query, Req, Res } from '@nestjs/common';
import { DogService } from './dog.service';
import type { Request, Response } from 'express'

// localhost: 3000/dog
@Controller('dog')
export class DogController {
  constructor(private readonly dogService: DogService) {}

  @Get()
  public getHello(): string {
    return this.dogService.getHello();
  }

//     @Get('greet/:id')
//   public introduce(@Req() request: Request /*@Res() response: Response*/) {
//     console.log('Params:', request.params);
//     console.log('Query:', request.query);

//     // Express (burak project)
//     // const result = this.dogService.introduce();
//     // response.status(200).send(result);
    
//     return this.dogService.introduce();
//   }

@Get('greet/:id')
public introduce(@Param() params: any, @Query() query: any): string {
  // Request'siz  srazu ichidagi param'ni qo'lga olamiz
    console.log('params:', params);
    console.log('query:', query);

  return this.dogService.introduce();
}

@Post('edit')
public modifyDetail(@Body() body: any): string {
    console.log('body:', body);

  return this.dogService.modifyDetail();
}

}

