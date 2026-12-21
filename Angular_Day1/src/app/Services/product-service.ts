import { inject, Service, Signal, signal, WritableSignal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { IProduct } from '../Interfaces/IProduct';

@Service()
export class ProductService {

    private http = inject(HttpClient)

    private url = "http://localhost:3000/products"

    private _products: WritableSignal<IProduct[]> = signal([]);

    public products: Signal<IProduct[]> = this._products.asReadonly();

    addProduct = (product: IProduct) => {
        this._products.update((old_products) => [...old_products, product])
    }

    getAllProducts = (): Observable<IProduct[]> => {
        return this.http.get<IProduct[]>(this.url).pipe(tap(response => { this._products.set(response) }))
    }

    deleteByProductName = (productName: string) => {
        this._products.update((old_products) => {
            return old_products.filter(
                (product) => product.productName != productName
            )
        })

    }
}
