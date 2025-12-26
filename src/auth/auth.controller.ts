import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthDTO } from './dto';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('signin')
  signin(@Body() dto: AuthDTO) {
    return this.authService.login(dto);
  }

  @Post('signUp')
  signUp(@Body() dto: AuthDTO) {
    return this.authService.signUp(dto);
  }
}
