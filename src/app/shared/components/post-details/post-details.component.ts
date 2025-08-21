import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Ipost } from '../../models/posts.model';
import { PostsService } from '../../services/posts.service';
import { SnackBarService } from '../../services/snackbar.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-post-details',
  templateUrl: './post-details.component.html',
  styleUrls: ['./post-details.component.scss']
})
export class PostDetailsComponent implements OnInit {
  postId !: string;
  postObj !: Ipost
  constructor(private _activatedRoute: ActivatedRoute, private _postsServ: PostsService, private _snackBar: SnackBarService, private _matDialog: MatDialog,private _router:Router) { }
  ngOnInit(): void {
    this.getPost()
  }
  getPost() {
    this.postId = this._activatedRoute.snapshot.paramMap.get('id')!
    this._postsServ.fetchPostsDetails(this.postId).subscribe({
      next: (post) => {
        this.postObj = post
        // console.log(post);

      },
      error: (err) => this._snackBar.openSnackBar(err)
    })
  }

  onRemove() {
    console.log('triiger');
    let matDialogConfig = new MatDialogConfig();
    matDialogConfig.width = '600px'
    matDialogConfig.maxWidth = '90%'
    matDialogConfig.data = `Are you sure,you want to remove ${this.postObj.title} Post`

    let matDialogRef = this._matDialog.open(GetConfirmComponent, matDialogConfig)
    matDialogRef.afterClosed().subscribe(res => {
      if (res) {
        this._postsServ.removePost(this.postId).subscribe({
          next: (res) => {
            this._snackBar.openSnackBar(`${this.postObj.title} is remove succesfully!!`)
            this._router.navigate(['post']) 
          },
          error :(err) => this._snackBar.openSnackBar(err)
        })
      }
    })
  }
}
