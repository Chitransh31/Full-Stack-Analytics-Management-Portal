import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RoleEntity } from './entities/role.entity';

@Injectable()
export class RolesRepository {
  constructor(
    @InjectRepository(RoleEntity)
    private readonly repo: Repository<RoleEntity>,
  ) {}

  async findAll(): Promise<RoleEntity[]> {
    return this.repo.find({ order: { name: 'ASC' } });
  }

  async findByName(name: string): Promise<RoleEntity | null> {
    return this.repo.findOne({ where: { name } });
  }

  async findById(id: string): Promise<RoleEntity | null> {
    return this.repo.findOne({ where: { id } });
  }

  async create(data: Partial<RoleEntity>): Promise<RoleEntity> {
    const role = this.repo.create(data);
    return this.repo.save(role);
  }
}
