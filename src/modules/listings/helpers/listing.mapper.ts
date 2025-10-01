import { ListingEntity } from '@/modules/listings/entities/listing.entity';

export function toListingSnapshotJson(listing: ListingEntity) {
  return {
    listingCategory: listing.listingCategoryId,
    listerType: listing.listerType,
    price: listing.price,
    priceUnit: listing.priceUnit,
    description: listing.description,
    tags: listing.tags,
    listingType: listing.listingType,
    expireAt: listing.expireAt,
    property: listing.property && {
      uniqueIdentifier: listing.property.uniqueIdentifier,
      description: listing.property.description,
      area: listing.property.area,
      address: listing.property.address,
      provinceCode: listing.property.province?.code,
      wardCode: listing.property.ward?.code,
      location: listing.property.location && {
        lat: listing.property.location.coordinates[1],
        lng: listing.property.location.coordinates[0],
      },
      direction: listing.property.direction,
      numberOfFloors: listing.property.numberOfFloors,
      numberOfBedrooms: listing.property.numberOfBedrooms,
      numberOfBathrooms: listing.property.numberOfBathrooms,
      legalStatus: listing.property.legalStatus,
    },
    createdAt: listing.createdAt,
  };
}
