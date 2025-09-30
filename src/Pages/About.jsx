import React from "react";
import Layout from "../Components/Layout/Layout";

const About = () => {
  return (
    <Layout className="w-full">
      {/* Banner */}
      <div className="w-full">
        <img
          src="/images/about-us-banner.jpg"
          alt="About Banner"
          className="w-full h-auto object-cover"
        />
      </div>

       <div className="max-w-6xl mx-auto px-4 md:px-8 py-10 md:py-16">
         <h1 className="text-3xl md:text-4xl font-bold text-center md:text-left mb-8">
          About Us
        </h1>

         <div className="space-y-6 text-gray-800 text-base md:text-lg leading-relaxed">
          <p>
            In the year 1952 a small outlet was opened near Bhavani Misal
            Lasalgav by Mr. They started serving delicacies
            from the Maharashtrian state of India. His signature dish Misal
            became an instant hit and came to be enjoyed by many people in the
            area. Because of this outlet the name Bhavani Misal became famous.
          </p>

          <p>
            Later his son Mr took charge and hence made it
            into a household name. Recipes were formalized and the operation
            standardized. Since then the brand has gone from just being a
            household name to one with prestige. Bhavani Misal is a name known
            for its standardisation of quality.
          </p>

          <p>
            Today Mr., the third-generation entrepreneur, is
            taking Bhavani Misal to new heights. A foodie by himself, Mr.
             is the major force behind the growth of the
            Bhavani Misal brand.
          </p>

          <p>
            Welcome all the Maharashtrian food lovers and specially all the fans
            of legendary & iconic Bhavani Misal.
          </p>

          <p>
            Bhavani Misal has a very humble beginning. The business was founded
            by Late Mr. and his wife in 1998. Later, Late
            Mr.  made it into a popular brand name.
          </p>

          <p>
            In a real sense this is a people’s brand as everyone knows that
            signboard-less government canteen near Bhavani Kacheri in Lasalgav saw
            this drool worthy Misal being served since its inception. The people
            who used to queue outside the Bhavani Office started calling it
            Bhavani Misal. This first outlet is tucked away in a busy street
            beside the tehsildar’s office in Thane. Bhavani Misal is known,
            arguably, for making Misal that is not only mouth-watering but also
            famously eye-watering.
          </p>

          <p>
            Later Laxmansheth’s son thought of taking
            this blazing, six-decades long legacy to other multiple locations
            and made sure that this soaring popular Misal is available to tickle
            the taste buds of all Misal Fans in different parts of Lasalgav,
            Ozar, Pimplegav, and now Nashik too.
          </p>

          <p>
            Currently having 20 Franchise outlets serving this Misal and gaining
            ever-growing fan base.
          </p>

          <p>
            The family migrated from Lasalgav to Nashik and had limited menu
            options to offer in the beginning. Considering the demand of all
            fans, Bhavani Misal serves mouthwatering Maharashtrian dishes.
          </p>

          <p>
            Food is now prepared in their central kitchen in Lasalgav and
            transported to multiple outlets to make sure the quality and
            consistency remains intact, letting its famous dish make a noise.
          </p>

          <p>
            Bhavani Misal is now envisioning to satiate the hunger of the fans
            of this much-coveted Maharashtrian snack across the country.
          </p>

          <p>Regards!</p>
          <p>Team Bhavani Misal</p>

          <p className="font-semibold">FOUNDERS:</p>
          <p></p>
          <p></p>
        </div>
      </div>
    </Layout>
  );
};

export default About;
