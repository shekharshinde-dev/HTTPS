import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Ipost } from '../../models/posts.model';
import { PostsService } from '../../services/posts.service';
import { SnackBarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit {
  isEditMode: boolean = false
  postsId !: string;
  postForm !: FormGroup;
  editObj !: Ipost;
  userIdArr: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  constructor(private _activatedRoute: ActivatedRoute, private _postsServ: PostsService, private _router: Router,private _snackBarServ:SnackBarService) { }

  ngOnInit(): void {
    this.createPostForm()
    this.getPostDetails()

  }
  getPostDetails() {
    this.postsId = this._activatedRoute.snapshot.paramMap.get('id')!
    if (this.postsId) {
      this.isEditMode = true
      this._postsServ.fetchPostsDetails(this.postsId)
        .subscribe({
          next: (data) => {
            this.editObj = data
            this.postForm.patchValue(data)
          }
        })
    } else {
      this.isEditMode = false
    }
  }

  createPostForm() {
    this.postForm = new FormGroup({
      title: new FormControl(null, [Validators.required]),
      content: new FormControl(null, [Validators.required]),
      userId: new FormControl(null, [Validators.required]),
    })
  }

  onAddPost() {
    if (this.postForm.valid) {
      let postObj = this.postForm.value
      console.log(postObj);
      this._postsServ.createPost(postObj).subscribe({
        next: data => {
          console.log(data)
          this._snackBarServ.openSnackBar(`The Post with title ${postObj.title} is created successfully!!`)
          this._router.navigate(['post'])

        },
        error: (err) => console.log(err)
      })

    }
  }
  onUpdatePost(){
     if (this.postForm.valid) {
      let updateObj :Ipost = {...this.postForm.value, id:this.postsId}
      console.log(updateObj);
      this._postsServ.UpdatePost(updateObj).subscribe({
        next: data => {
          console.log(data)
          this._snackBarServ.openSnackBar(`The Post with title ${updateObj.title} is updated successfully!!`)
          this._router.navigate(['post'])

        },
        error: (err) => console.log(err)
      })
    }
  }
}
