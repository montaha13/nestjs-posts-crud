import { IsString, MinLength, IsBoolean } from 'class-validator';

export class CreatePostDto {
  @IsString()
  @MinLength(5)
  title: string;

  @IsString()
  @MinLength(10)
  description: string;

  @IsBoolean()
  status: boolean;
}
