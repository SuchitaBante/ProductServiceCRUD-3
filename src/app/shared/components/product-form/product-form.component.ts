import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Iproduct } from '../../models/Iproduct';
import { ProductService } from '../../service/productService.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackBarService } from '../../service/snackBarService';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit {

  editObjPatch!:Iproduct
  isInEditMode:boolean=false

  @ViewChild('ProductForm') ProductForm!: NgForm

  constructor(private _productservice: ProductService, private _snackbar: SnackBarService) { }

  ngOnInit(): void {
this.  getEditedObject()

  }

  onAddProduct() {
    if (this.ProductForm.form.valid) {
      let New_Obj: Iproduct = {
        ...this.ProductForm.form.value,
        serviceId: Date.now().toString()
      }
      this._productservice.createProduct(New_Obj).subscribe({
        next: (data) => {
          this._snackbar.openSnackBar(data.msg)
          this.ProductForm.reset()
        }
      })

    }
  }
  getEditedObject(){
    this._productservice.editObjects.subscribe({
      next: (data)=>{
        this.editObjPatch=data
        this.isInEditMode=true
        this.ProductForm.form.patchValue(data)
      }
    })
  }
  onUpdateProduct() {
if (this.ProductForm.form.valid){
  let Updated_Obj:Iproduct={
    ...this.ProductForm.form.value,
    serviceId:this.editObjPatch.serviceId
  }
  this._productservice.updateproductObj(Updated_Obj).subscribe({
    next: (data)=>{
      this._snackbar.openSnackBar(data.msg)
      this.isInEditMode=false
      this.ProductForm.reset()
    }
  })
}
  }
}
