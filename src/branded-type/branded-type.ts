
declare const __brand: unique symbol;

export type Brand<T, B extends string> = T & { [__brand]: B };

// A lesser abstract example of a branded type without generics
export type BrandedType = string & {
    [__brand]: "invoiceid";
}

export type SaleId = Brand<string, 'SaleId'>;

export function toString(saleId: SaleId): string {
    return `${saleId}`;
}

export function createSaleId(id: string): SaleId {
    return id as SaleId;
}

const aSaleId = createSaleId("some-sale-id");

// SaleId is a typ not a constructor
// const aSaleId: SaleId = new SaleId("andre winkler");

console.log(toString(aSaleId));

// Does not comppie...
// console.log(toString("saleId"));
