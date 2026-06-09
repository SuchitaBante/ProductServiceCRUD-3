import { Injectable } from "@angular/core";
import { Iproduct } from "../models/Iproduct";
import { Observable , of, Subject} from "rxjs";
import { Ires } from "../models/Iproduct";

@Injectable({
    providedIn: 'root'
})
export class ProductService{
  private editObjectSub$: Subject<Iproduct>= new Subject <Iproduct>();
  editObjects: Observable<Iproduct>=this.editObjectSub$.asObservable()
    
    prodArr: Array<Iproduct>=[
        
  {
    serviceId: "SP101",
    serviceName: "Laptop Repair",
    provider: "TechCare",
    price: 1999,
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475"
  },
  {
    serviceId: "SP102",
    serviceName: "Home Cleaning",
    provider: "CleanPro",
    price: 999,
    imageUrl: "https://images.unsplash.com/photo-1581578731548-c64695cc6952"
  },
  
  {
    serviceId: "SP104",
    serviceName: "Electrician",
    provider: "Spark Solutions",
    price: 799,
    imageUrl: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4"
  },
  {
    serviceId: "SP105",
    serviceName: "Plumbing",
    provider: "QuickPlumb",
    price: 899,
    imageUrl: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39"
  },
  {
    serviceId: "SP106",
    serviceName: "Painting Service",
    provider: "ColorCraft",
    price: 2999,
    imageUrl: "https://images.unsplash.com/photo-1562259949-e8e7689d7828"
  },
  {
  serviceId: "SP201",
    serviceName: "Web Development",
    provider: "CodeCraft",
    price: 15000,
    imageUrl: "https://picsum.photos/id/180/600/400"
  },
  {
    serviceId: "SP202",
    serviceName: "Graphic Design",
    provider: "DesignHub",
    price: 8000,
    imageUrl: "https://picsum.photos/id/24/600/400"
  },
  {
    serviceId: "SP203",
    serviceName: "Digital Marketing",
    provider: "MarketPro",
    price: 12000,
    imageUrl: "https://picsum.photos/id/48/600/400"
  },
  {
    serviceId: "SP204",
    serviceName: "Photography",
    provider: "PhotoStudio",
    price: 5000,
    imageUrl: "https://picsum.photos/id/65/600/400"
  },
  {
    serviceId: "SP205",
    serviceName: "Video Editing",
    provider: "EditX",
    price: 7000,
    imageUrl: "https://picsum.photos/id/91/600/400"
  },
  {
    serviceId: "SP206",
    serviceName: "Mobile App Development",
    provider: "AppTech",
    price: 25000,
    imageUrl: "https://picsum.photos/id/119/600/400"
  },
  {
    serviceId: "SP207",
    serviceName: "SEO Optimization",
    provider: "RankBoost",
    price: 9000,
    imageUrl: "https://picsum.photos/id/160/600/400"
  },
  {
    serviceId: "SP208",
    serviceName: "Cloud Consulting",
    provider: "CloudNet",
    price: 30000,
    imageUrl: "https://picsum.photos/id/201/600/400"
  }
];
fetchAllProducts():Observable<Iproduct[]>{
  return of (this.prodArr)
  
}
createProduct(New_Obj:Iproduct):Observable<Ires<Iproduct>>{
  this.prodArr.unshift(New_Obj)
  return of ({
    msg:`The Product with id ${New_Obj.serviceId} is created Successfully...!!!`,
    data:New_Obj
  })

}
editproductObj(editObj:Iproduct){
  this.editObjectSub$.next(editObj)
}
    updateproductObj(updatedObj:Iproduct){
      let GETINDEX = this.prodArr.findIndex((p)=>p.serviceId===updatedObj.serviceId)
      this.prodArr[GETINDEX]=updatedObj
      return of({
        msg: `The product with id ${updatedObj.serviceId} is updated Successfully...!!!`,
        data:updatedObj
      })
    }
    removeproduct(removeId:string){
      let GETINDEX= this.prodArr.findIndex((p)=>p.serviceId===removeId)
    let arr= this.prodArr.splice(GETINDEX,1)
    return of ({
      msg:`The product with id ${removeId} is removed successfully...!!!!`,
      data: arr[0]
    })

    }
}