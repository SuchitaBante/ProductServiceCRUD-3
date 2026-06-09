import { Component, OnInit } from '@angular/core';
import { Iproduct } from '../../models/Iproduct';
import { ProductService } from '../../service/productService.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackBarService } from '../../service/snackBarService';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent  implements OnInit{

  getAllProducts!:Iproduct[]
  constructor(private _prodservice:ProductService, private _matDialog:MatDialog, private _snackBar:SnackBarService){}

ngOnInit(): void {

  this.getAll()
}


getAll(){
  this._prodservice.fetchAllProducts().subscribe({
    next: (data)=>{
      this.getAllProducts=data
    }
  })

}

onEditProduct(editObj:Iproduct){
  this._prodservice.editproductObj(editObj)

}
onRemoveProduct(removeId:string){
  let config= new MatDialogConfig()
  config.width='400'
  config.disableClose=true
  config.data=`Are You sure you want to remove the product with id ${removeId}..?`

  let _matRef= this._matDialog.open(GetConfirmComponent, config);
  _matRef.afterClosed().subscribe((GetConfirm)=>{
    if (GetConfirm){
      this._prodservice.removeproduct(removeId).subscribe({
        next:(data)=>{
          this._snackBar.openSnackBar(data.msg)
        },
        error: (err)=>{
          this._snackBar.openSnackBar(err)
        }
      })
    }
  })

}
}
