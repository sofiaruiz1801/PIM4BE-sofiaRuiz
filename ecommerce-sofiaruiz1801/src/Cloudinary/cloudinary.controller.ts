import {
  Controller,
  FileTypeValidator,
  MaxFileSizeValidator,
  Param,
  ParseFilePipe,
  ParseUUIDPipe,
  Put,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { CloudinaryService } from './cloudinary.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { AuthGuard } from 'src/Auth/guards/auth.guard';
import { Roles } from 'src/Decorators/rols.decorator';
import { RolesGuard } from 'src/Auth/guards/roles.guard';
import { Role } from 'src/Auth/roles.enum';
import { ApiBearerAuth } from '@nestjs/swagger';

@Controller('files')
export class CloudinaryController {
  constructor(private readonly cloudinaryService: CloudinaryService) {}

  @ApiBearerAuth()
  @Put('upload/:id') //recibe un archivo.jpg --> se transforma a un formato binario (buffer)
  @Roles(Role.ADMIN)
  @UseGuards(AuthGuard, RolesGuard)
  @UseInterceptors(FileInterceptor('file')) //este decorador almacena el archivo en la metadata
  uploadImage(
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({
            maxSize: 1000000,
            message: 'File is too large',
          }),
          new FileTypeValidator({
            fileType: /(jpeg|jpg|png|webp)$/,
          }),
        ],
      }),
    )
    file: Express.Multer.File,
    @Param('id', ParseUUIDPipe) productId: string,
  ) {
    return this.cloudinaryService.uploadImage(file, productId);
  }
}
