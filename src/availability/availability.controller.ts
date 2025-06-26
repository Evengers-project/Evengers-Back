import { Controller, Get, Post, Body, Patch, Param, Delete, Req, HttpException, HttpStatus, ParseIntPipe } from "@nestjs/common"
import { AvailabilityService } from "./availability.service"
import { CreateAvailabilityDto, CreateAvailabilityDtoPayload } from "./dto/create-availability.dto"
import { UpdateAvailabilityDto } from "./dto/update-availability.dto"
import { UserService } from "src/user/user.service"
import { RequestWithPayload } from "src/auth/types"
import * as jwt from "jsonwebtoken"
import { JwtPayload } from "jsonwebtoken"
@Controller("availability")
export class AvailabilityController {
  constructor(
    private readonly availabilityService: AvailabilityService,
    private readonly userService: UserService,
  ) {}

  @Post()
  async create(@Body() createAvailabilityDto: CreateAvailabilityDto, @Req() req: RequestWithPayload): Promise<void> {
    const authHeader = req.headers.authorization

    if (!authHeader) {
      throw new HttpException("Authorization header missing", HttpStatus.UNAUTHORIZED)
    }
    const token = authHeader.replace("Bearer ", "")

    const decoded = jwt.decode(token) as JwtPayload | null
    if (!decoded || typeof decoded !== "object" || !("sub" in decoded)) {
      throw new HttpException("not able to decode JWT", HttpStatus.BAD_REQUEST)
    }

    const foundUser = await this.userService.getById(Number(decoded.sub))
    if (!foundUser) throw new HttpException("User not found", HttpStatus.NOT_FOUND)
    const data: CreateAvailabilityDtoPayload = {
      ...createAvailabilityDto,
      userId: foundUser.data.id,
    }
    const result = await this.availabilityService.create(data)
    if (!result.success) {
      throw new HttpException(result.message || "Bad Request", HttpStatus.BAD_REQUEST)
    }
  }

  @Get()
  findAll() {
    return this.availabilityService.findAll()
  }

  @Get(":id")
  async findOne(@Param("id", ParseIntPipe) id: number, @Req() req: RequestWithPayload) {
    const authHeader = req.headers.authorization

    if (!authHeader) {
      throw new HttpException("Authorization header missing", HttpStatus.UNAUTHORIZED)
    }
    const token = authHeader.replace("Bearer ", "")

    const decoded = jwt.decode(token) as JwtPayload | null
    if (!decoded || typeof decoded !== "object" || !("sub" in decoded)) {
      throw new HttpException("not able to decode JWT", HttpStatus.BAD_REQUEST)
    }
    const foundUser = await this.userService.getById(Number(decoded.sub))
    if (!foundUser) throw new HttpException("User not found", HttpStatus.NOT_FOUND)
    const isAdmin = decoded.role === "admin"

    if (!isAdmin && !isOwner) {
      throw new HttpException("Forbidden", HttpStatus.FORBIDDEN)
    }
    return this.availabilityService.findOne(id)
  }

  @Patch(":id")
  update(@Param("id") id: string, @Body() updateAvailabilityDto: UpdateAvailabilityDto) {
    return this.availabilityService.update(+id, updateAvailabilityDto)
  }

  @Delete(":id")
  async remove(@Param("id", ParseIntPipe) id: number, @Req() req: RequestWithPayload) {
    const authHeader = req.headers.authorization

    if (!authHeader) {
      throw new HttpException("Authorization header missing", HttpStatus.UNAUTHORIZED)
    }
    const token = authHeader.replace("Bearer ", "")

    const decoded = jwt.decode(token) as JwtPayload | null
    if (!decoded || typeof decoded !== "object" || !("sub" in decoded)) {
      throw new HttpException("not able to decode JWT", HttpStatus.BAD_REQUEST)
    }
    const availability = this.availabilityService.findOne(id)
    if (!availability) {
      throw new HttpException("Availability not found", HttpStatus.NOT_FOUND)
    }
    const foundUser = await this.userService.getById(Number(decoded.sub))
    if (!foundUser) throw new HttpException("User not found", HttpStatus.NOT_FOUND)
    const isAdmin = decoded.role === "admin"
    const isOwner = availability.userId === foundUser.data.id

    if (!isAdmin && !isOwner) {
      throw new HttpException("Forbidden", HttpStatus.FORBIDDEN)
    }

    await this.availabilityService.remove(id)
  }
}
