import { Component, Input, OnInit } from '@angular/core';
import { Ipost } from '../../models/posts.model';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent implements OnInit{
  @Input() postObj !: Ipost;
  constructor(private _router:Router,private _activatedRoute:ActivatedRoute){}
  ngOnInit(): void {
    
  }

}
