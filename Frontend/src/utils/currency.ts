import type{ Currency } from "../types";

export function convertAmount (amount : number, from : Currency, to : Currency,rate:number){
        if (from == to) return amount
        return from == "USD" ?  amount * rate : amount / rate
}