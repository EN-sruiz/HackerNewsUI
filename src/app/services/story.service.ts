import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { StoryModel } from "../models/story.model";
import { environment } from "../../environments/environment";

@Injectable({
    providedIn: 'root'
})
export class StoryService {
    httpOptions = {
        headers: new HttpHeaders({ 'content-type': 'application/json' })
    };
    constructor(private http: HttpClient) { }

    GetNewStories(){
        return this.http.get<StoryModel[]>(environment.apiUrl+'story', this.httpOptions);
    }
}