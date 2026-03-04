export interface ILocation {
    type: "Point";
    coordinates: [number, number];
    address?: string;
}

export interface IPagination {
    page: number;
    limit: number;
    total: number;
    pages: number;
}

export interface ITimestamps {
    createdAt?: Date;
    updatedAt?: Date;
}
