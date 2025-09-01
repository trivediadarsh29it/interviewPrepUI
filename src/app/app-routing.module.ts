import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CategoryDetailsComponent } from './category/category-details/category-details.component';
import { CategoryAddComponent } from './category/category-add/category-add.component';
import { ReviewAddComponent } from './Review/review-add/review-add.component';
import { ReviewDetailComponent } from './Review/review-detail/review-detail.component';
import { SignInComponent } from './auth/sign-in/sign-in.component';
import { SignUpComponent } from './auth/sign-up/sign-up.component';
import { ProductdetailsComponent } from './product/productdetails/productdetails.component';

const routes: Routes = [
  { path: 'category', component: CategoryDetailsComponent },
  { path: 'categoryadd', component: CategoryAddComponent },
  //{path:'**',component: CategoryAddComponent},
  {path:'review-add',component: ReviewAddComponent},
  {path:'review-details/:id',component: ReviewDetailComponent},
  {path:'signin',component: SignInComponent},
  {path:'signup',component: SignUpComponent},
  {path:'productdetails',component: ProductdetailsComponent}


];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
