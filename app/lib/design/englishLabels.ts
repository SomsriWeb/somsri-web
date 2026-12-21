import { FabricKey, ProductTypeKey } from './variable';

// Keep the canvas, control labels and exported design in sync without changing asset keys.
export const productNames: Record<ProductTypeKey, string> = {
    [ProductTypeKey.TSHIRT]: 'T-shirt',
    [ProductTypeKey.POLO]: 'Polo shirt',
    [ProductTypeKey.TOTEBAG]: 'Tote bag',
    [ProductTypeKey.APRON]: 'Apron',
};

export const fabricNames: Record<FabricKey, string> = {
    [FabricKey.COTTONCOMB]: 'Cotton Comb',
    [FabricKey.COTTON100]: '100% Cotton',
    [FabricKey.SUPERSOFF]: 'SuperSoff',
    [FabricKey.MICROSPORT]: 'Micro Sport',
    [FabricKey.TC_LACOSTE]: 'TC Lacoste',
    [FabricKey.DRYTECH]: 'Dry Tech',
    [FabricKey.CANVAS_12_ONZE]: '12 oz Canvas',
    [FabricKey.DEFAULT]: 'Apron Fabric',
};

export const styleNames: Record<string, string> = {
    tshirt: 'Crew neck',
    tshirtv: 'V-neck',
    standard: 'Standard',
    spiral: 'Spiral',
    korea: 'Korean style',
};
