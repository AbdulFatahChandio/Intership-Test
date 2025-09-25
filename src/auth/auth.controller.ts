import { Body, Controller, Post } from "@nestjs/common";
import { SignUpDto } from "./dto/sign-up.dto";
import { AuthService } from "./auth.service";
import { SignInDto } from "./dto/sign-in.dto";
import { ApiTags, ApiOperation, ApiResponse } from "@nestjs/swagger";

@ApiTags("Auth") // 👈 Groups endpoints under "Auth"
@Controller("auth")
export class AuthController {
    constructor(private authService: AuthService) {}

    @Post("/signup")
    @ApiOperation({ summary: "Register a new user" })
    @ApiResponse({ status: 201, description: "User registered successfully" })
    @ApiResponse({ status: 400, description: "Validation error" })
    signup(@Body() dto: SignUpDto) {
        return this.authService.signup(dto);
    }

    @Post("/signin")
    @ApiOperation({ summary: "Login a user" })
    @ApiResponse({ status: 200, description: "User signed in successfully, returns JWT token" })
    @ApiResponse({ status: 401, description: "Invalid credentials" })
    signin(@Body() dto: SignInDto) {
        return this.authService.signin(dto);
    }
}
