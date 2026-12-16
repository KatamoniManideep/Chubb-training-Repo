
import { Component, inject, signal } from '@angular/core';
import { PostService, Post } from '../post-service';

@Component({
  selector: 'app-posts',
  imports: [],
  templateUrl: './posts.html',
  styleUrl: './posts.css'
})
export class Posts {

  postService = inject(PostService);

  posts = signal<Post[]>([]);
  message = signal('');

  // Get All Posts
  loadPosts() {
    this.postService.getPosts().subscribe({
      next: data => {
        this.posts.set(data);
        this.message.set('Posts Loaded.');
      },
      error: err => {
        console.log(err);
        this.message.set('Failed to load posts.');
      }
    });
  }

  // Get Post By ID
  getPost(id: number) {
    this.postService.getPostById(id).subscribe({
      next: data => {
        console.log(data);
        this.message.set('Post Found: ' + data.title);
      },
      error: err => {
        console.log(err);
        this.message.set('Post not found.');
      }
    });
  }

  // Create Post
  addPost() {
    const newPost = {
      userid: 1,
      title: 'AGI',
      body: 'Artificial General Intelligence.'
    };

    this.postService.addPost(newPost).subscribe({
      next: data => {
        console.log('Created:', data);

        this.posts.update(oldPosts => [
          ...oldPosts,
          data
        ]);

        this.message.set('Post Created Successfully.');
      },
      error: err => {
        console.log(err);
        this.message.set('Failed to create post.');
      }
    });
  }

  // Update Post
  updateUser(post: Post) {
    const updatedPost = {
      ...post,
      title: 'Updated Post'
    };

    this.postService.updatePost(post.id, updatedPost).subscribe({
      next: data => {
        console.log('Updated:', data);

        this.posts.update(oldPosts =>
          oldPosts.map(p => p.id === post.id ? data : p)
        );

        this.message.set('Post Updated Successfully.');
      },
      error: err => {
        console.log(err);
        this.message.set('Failed to update post.');
      }
    });
  }

  // Delete Post
  deletePost(id: number) {
    this.postService.deletePost(id).subscribe({
      next: () => {
        this.posts.update(oldPosts =>
          oldPosts.filter(p => p.id !== id)
        );

        this.message.set('Post Deleted Successfully.');
      },
      error: err => {
        console.log(err);
        this.message.set('Failed to delete post.');
      }
    });
  }
}
