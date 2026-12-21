import { Component, inject, signal, WritableSignal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductService } from '../Services/product-service';

@Component({
  imports: [RouterLink],
  selector: 'product-details',
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails {
  // private route=inject(ActivatedRoute)
  // productName=this.route.snapshot.queryParamMap.get('productName')
  // brandName=this.route.snapshot.queryParamMap.get('brandName')
  // price=this.route.snapshot.queryParamMap.get('price')
 
  private service = inject(ProductService)
  private route = inject(Router)
 
  //Access readonly product signal
  products = this.service.products;//[]
 
  isLoading: WritableSignal<boolean> = signal(false)
  errorMsg: WritableSignal<string> = signal('')
 
  ngOnInit() {
    this.fetchProducts()
  }
 
  fetchProducts = () => {
    this.isLoading.set(true)
 
    this.service.getAllProducts().subscribe(
      {
        next: () => {
          this.isLoading.set(false)
        },
        error: (error) => {
          this.errorMsg.set(error)
          console.log(error);
 
        },
      }
    )
  }
}