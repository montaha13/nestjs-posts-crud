import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MongoRepository } from 'typeorm';
import { Post } from './post.entity';
import { ObjectId } from 'mongodb';

@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(Post)
    private postRepo: MongoRepository<Post>,
  ) {}

  create(post: Partial<Post>) {
    const p = this.postRepo.create(post);
    return this.postRepo.save(p);
  }

  findAll() {
    return this.postRepo.find();
  }

  async findOne(id: string) {
  const post = await this.postRepo.findOne({
    where: { _id: new ObjectId(id) },
  });

  if (!post) throw new NotFoundException('Post non trouvé');
  return post;
}


  async update(id: string, data: Partial<Post>) {
  const post = await this.findOne(id);
  Object.assign(post, data);
  return this.postRepo.save(post);
}


  async delete(id: string) {
  const post = await this.findOne(id);
  await this.postRepo.remove(post);
  return { message: 'Post supprimé' };
}

  async groupPosts() {
    return this.postRepo.aggregate([
      {
        $group: {
          _id: '$status',
          totalPosts: { $sum: 1 },
        },
      },
    ]).toArray();
  }
}
