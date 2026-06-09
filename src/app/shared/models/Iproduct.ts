export interface Iproduct{
    serviceId: string;
    serviceName: string;
    provider: string;
    price: number;
    imageUrl: string;
}
export interface Ires <T>{
    msg:string;
    data: T
}