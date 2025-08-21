import { Component, OnChanges, OnInit } from '@angular/core';
import { Ipost } from '../../models/posts.model';
import { PostsService } from '../../services/posts.service';
import { SnackBarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss']
})
export class PostDashboardComponent implements OnInit {
  postsArr: Ipost[] = []

  constructor(private _postsServ: PostsService, private _snackBar: SnackBarService) { }
  ngOnInit(): void {
    this.getAllPosts()
  }
  getAllPosts() {
    this._postsServ.fetchAllPosts().subscribe({
      next: (posts) => {
        // this.postsArr = posts
        console.log(posts);
        let arr: Ipost[] = [];
        for (const key in posts) {
          arr.unshift({ ...posts[key], id: key })
        }
        console.log(arr)
        this.postsArr = arr;
        
      },
      error: (err) => {
        this._snackBar.openSnackBar(err.error.error)
      }
    })
  }
}
