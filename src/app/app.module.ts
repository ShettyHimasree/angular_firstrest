
import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DataComponent } from './data/data.component';
import { FormsModule } from '@angular/forms';
import { ProductCardComponent } from './product-card/product-card.component';
import { Data2Component } from './data2/data2.component';
import { AsyncappComponent } from './asyncapp/asyncapp.component';
import { ApiclientComponent } from './apiclient/apiclient.component';
import { provideHttpClient } from '@angular/common/http';
import { PhotosCComponent } from './photos-c/photos-c.component';
import { FormComponent } from './form/form.component';
import { AddloanComponent } from './addloan/addloan.component';
import { FormBuilderComponent } from './form-builder/form-builder.component';
import { ReactiveComponent } from './reactive/reactive.component';
import { Boot } from './boot/boot';
import { HomeComponent } from './home/home.component';


@NgModule({
  declarations: [
    AppComponent,
    DataComponent,
    ProductCardComponent,
    Data2Component,
    AsyncappComponent,
    ApiclientComponent,
    PhotosCComponent,
    FormComponent,
    AddloanComponent,
    FormBuilderComponent,
    ReactiveComponent,
    Boot,
    HomeComponent
    
  ],

  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [provideClientHydration(),provideHttpClient()],
  bootstrap: [AppComponent]
})
export class AppModule { }
