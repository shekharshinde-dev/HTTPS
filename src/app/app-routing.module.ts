import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PostDashboardComponent } from './shared/components/post-dashboard/post-dashboard.component';
import { PostFormComponent } from './shared/components/post-form/post-form.component';
import { PostDetailsComponent } from './shared/components/post-details/post-details.component';

const routes: Routes = [
  {
    path: 'post', children: [
      { path: '', component: PostDashboardComponent },
      { path: 'addPost', component: PostFormComponent },
      { path: ':id', component: PostDetailsComponent },
      { path: ':id/edit', component: PostFormComponent },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
