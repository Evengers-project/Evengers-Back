import { Test, TestingModule } from '@nestjs/testing';
import { UserStatus } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateUserDto } from './dto/CreateUserDto';
import { UserService } from './user.service';

const prismaMock = {
  user: {
    create: jest.fn(),
    findUnique: jest.fn()
  }
}


describe('UserService', () => {
  let service: UserService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UserService,
        {
          provide: PrismaService,
          useValue: prismaMock
        }
      ],
    }).compile();

    service = module.get<UserService>(UserService);
    prismaMock.user.create.mockClear();
    prismaMock.user.findUnique.mockClear();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });


  describe('when the create method is called', () => {

    describe('when the create method return message', () => {
      it('should return message on success', async () => {
        const createUserDto: CreateUserDto = {
          email: 'test@test.test',
          password: '12345678'
        }

        prismaMock.user.create.mockResolvedValue({
          id: 1,
          email: createUserDto.email,
          password: createUserDto.password,
          status: UserStatus.PENDING
        })

        const resultat = await service.create(createUserDto);
        console.log("🚀 ~ it ~ resultat:", resultat)
        expect(resultat).toMatchObject({ message: 'User created successfully', success: true })

      })

      it('should return message on error', async () => {
        const createUserDto: CreateUserDto = {
          email: 'test@test.test',
          password: '123'
        }
        const errorValue = 'email already taken';
        prismaMock.user.create.mockRejectedValue(new Error(errorValue))

        const resultat = await service.create(createUserDto);
        expect(resultat).toMatchObject({ message: errorValue, success: false })

      })

    });

  });

  describe('when the getByEmail method is called', () => {

 

    it('should return user ', async () => {

      const createUserDto: CreateUserDto = {
        email: 'test@test.test',
        password: '12345678'
      }

      const mockPrismaUser = {
        id: 1,
        email: createUserDto.email,
        password: createUserDto.password,
        status: UserStatus.PENDING,
        created_at: new Date(),
        updated_at: new Date()
      };

      prismaMock.user.findUnique.mockResolvedValue(mockPrismaUser)
      

      const result = await service.getByEmail(createUserDto.email)
      expect(result).toBe(mockPrismaUser);
      expect(prismaMock.user.findUnique).toHaveBeenCalledTimes(1)
      expect(prismaMock.user.findUnique).toHaveBeenCalledWith({where: {email: createUserDto.email}})
       
    })

      

    });



});
