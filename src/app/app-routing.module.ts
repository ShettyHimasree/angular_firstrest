



import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { Boot } from './boot/boot';
import { FormBuilderComponent } from './form-builder/form-builder.component';
import { ReactiveComponent } from './reactive/reactive.component';
import { FormComponent } from './form/form.component';
import { ApiclientComponent } from './apiclient/apiclient.component';
import { AddloanComponent } from './addloan/addloan.component';
import { AsyncappComponent } from './asyncapp/asyncapp.component';
import { DataComponent } from './data/data.component';
import { Data2Component } from './data2/data2.component';
import { ProductCardComponent } from './product-card/product-card.component';
import { PhotosCComponent } from './photos-c/photos-c.component';

const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'boot', component: Boot },
  { path: 'form-builder', component: FormBuilderComponent },
  { path: 'reactive', component: ReactiveComponent },
  { path: 'form', component: FormComponent },
  { path: 'apiclient', component: ApiclientComponent },
  { path: 'addloan', component: AddloanComponent },
  { path: 'asyncapp', component: AsyncappComponent },
  { path: 'data', component: DataComponent },
  { path: 'data2', component: Data2Component },
  { path: 'product-card', component: ProductCardComponent },
  { path: 'photos-c', component: PhotosCComponent },
  { path: '**', redirectTo: '/home' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
