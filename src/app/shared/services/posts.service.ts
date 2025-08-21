import { HttpClient, HttpHeaderResponse, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { environment } from "src/app/environments/environment.prod";
import { Ipost } from "../models/posts.model";

@Injectable({
    providedIn: 'root'
})
export class PostsService {
    BASE_URL: string = environment.POST_BASE_URL
    POST_URL: string = `${this.BASE_URL}/posts.json`

    constructor(private http: HttpClient) { }

    fetchAllPosts(): Observable<any> {
        let headers = new HttpHeaders()
                            .set("Content-Type","application/jsonposts")
                            .set("auth","Bears Token form LS(On Login)")
        return this.http.get<any>(this.POST_URL,{
            headers : headers
        })
    }
    fetchPostsDetails(id:string):Observable<Ipost>{
        let POST_URL = `${this.BASE_URL}/posts/${id}.json`
        return this.http.get<any>(POST_URL)
    }
    createPost(post:Ipost):Observable<any>{
        return this.http.post(this.POST_URL,post)
    }
    UpdatePost(updateObj:Ipost):Observable<any>{
        let EDIT_URL = `${this.BASE_URL}/posts/${updateObj.id}.json`
     return this.http.patch(EDIT_URL,updateObj)
    }
    removePost(id:string):Observable<any>{
        let DELETE_URL = `${this.BASE_URL}/posts/${id}.json`;
        return this.http.delete(DELETE_URL)
    }
}