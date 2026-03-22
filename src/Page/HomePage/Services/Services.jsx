import ServicesCard from "./ServicesCard";

import {
  FaShippingFast,
  FaTruck,
  FaWarehouse,
  FaMoneyBillWave,
  FaBuilding,
  FaUndo
} from "react-icons/fa";

const servicesData = [
  {
    title: "Express & Standard Delivery",
    description:
      "We deliver parcels within 24–72 hours in Dhaka, Chittagong, Sylhet, Khulna, and Rajshahi.",
    icon: <FaShippingFast />
  },
  {
    title: "Nationwide Delivery",
    description:
      "We deliver parcels nationwide with home delivery in every district.",
    icon: <FaTruck />
  },
  {
    title: "Fulfillment Solution",
    description:
      "Inventory management, order processing, packaging and after sales support.",
    icon: <FaWarehouse />
  },
  {
    title: "Cash on Home Delivery",
    description:
      "100% cash on delivery anywhere in Bangladesh with product safety.",
    icon: <FaMoneyBillWave />
  },
  {
    title: "Corporate Service",
    description:
      "Customized corporate services including warehouse and inventory management.",
    icon: <FaBuilding />
  },
  {
    title: "Parcel Return",
    description:
      "Customers can return or exchange products easily through reverse logistics.",
    icon: <FaUndo />
  }
];

const Services = () => {
  return (
    <section className="py-20 bg-base-200">
      <div className="max-w-7xl mx-auto px-5">

        {/* Title */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">Our Services</h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, index) => (
            <ServicesCard
              key={index}
              service={service}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;