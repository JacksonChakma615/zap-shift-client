import React from "react";
import { useForm, useWatch } from "react-hook-form";
import { useLoaderData } from "react-router";
import Swal from "sweetalert2";

const SentParcel = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    control
  } = useForm();

  const serviceCenter = useLoaderData();
  const regionsDublicate = serviceCenter.map((c) => c.region);
  const regions = [...new Set(regionsDublicate)];

  // ---------- FIXED useWatch ----------
  const senderRegion = useWatch({
    control,
    name: "senderRegion",
  });

  const receverRegion = useWatch({
    control,
    name: "receverRegion",
  });

  // -----------------------------------

  const districtByRegion = (region) => {
    if (!region) return [];
    const regionDistricts = serviceCenter.filter((c) => c.region === region);

    const districts = regionDistricts.map((d) => d.district);
    return districts;
  };

  const handleSentParcel = (data) => {
    console.log(data);

    // ---------- FIXED parceltype ----------
    const isDocument = data.parceltype === "Document";
    // ----------------------------------------

    const isSamedistrict = data.senderdistrict === data.receverdistrict;
    const ParcelWeight = parseFloat(data.parcelWeight);
    let cost = 0;

    if (isDocument) {
      cost = isSamedistrict ? 60 : 80;
    } else {
      if (ParcelWeight < 3) {
        cost = isSamedistrict ? 110 : 150;
      } else {
        const minCharge = isSamedistrict ? 110 : 150;
        const extraWeight = ParcelWeight - 3;
        const extraCharge = isSamedistrict ? extraWeight * 40 : extraWeight * 40 + 40;
        cost = minCharge + extraCharge;
      }
    }

    console.log("cost", cost);

    Swal.fire({
      title: "Agree with the cost?",
      text: `You will be charged ${cost} taka`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: " I agree!"
    }).then((result) => {
      if (result.isConfirmed) {


        // Swal.fire({
        //   title: "Deleted!",
        //   text: "Your file has been deleted.",
        //   icon: "success"
        // });

      }
    });
  };

  return (
    <div>
      <h2 className="text-5xl font-bold"> Sent A Parcel</h2>
      <form
        onSubmit={handleSubmit(handleSentParcel)}
        className="mt-12 p-4 text-black"
      >
        {/* parcel document  type*/}
        <div className="">
          <label className="label mr-4">
            <input
              type="radio"
              {...register("parceltype")}
              value="Document"
              className="radio"
              defaultChecked
            />
            Document{" "}
          </label>

          <label className="label">
            <input
              type="radio"
              {...register("parceltype")}
              value="Non-Document"
              className="radio"
            />
            Non-Document{" "}
          </label>
        </div>

        {/* parcel info: name, weight */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 my-8">
          {/* Parcel Name */}
          <fieldset className="fieldset">
            <label className="label">Parcel Name </label>
            <input
              type="text"
              {...register("ParcelName")}
              className="input w-full"
              placeholder="Parcel Name"
            />
          </fieldset>

          <fieldset className="fieldset">
            {/* Parcel Weight */}
            <label className="label">Parcel Weight (kg) </label>
            <input
              type="number"
              {...register("ParcelWeight")}
              className="input w-full"
              placeholder="Parcel Weight"
            />
          </fieldset>
        </div>

        {/* tow colum */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 my-8">
          {/* sender info/ detels */}
          <fieldset className="fieldset">
            <h2 className="text-2xl font-semibold">Sender detels</h2>

            {/* Sender Name */}
            <label className="label">Sender Name</label>
            <input
              type="text"
              {...register("SenderName")}
              className="input w-full"
              placeholder="Sender Name"
            />

            {/* Sender email */}
            <label className="label">Sender email</label>
            <input
              type="text"
              {...register("Senderemail")}
              className="input w-full"
              placeholder="Sender email"
            />

            {/* sendar region */}
            <fieldset className="fieldset">
              <legend className="fieldset-legend"> sendar region</legend>
              <select
                {...register("senderRegion")}
                defaultValue="Pick a region"
                className="select"
              >
                <option disabled={true}>Pick a region</option>

                {regions.map((r, index) => (
                  <option key={index} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </fieldset>

            {/* sendar district */}
            <fieldset className="fieldset">
              <legend className="fieldset-legend"> sendar district</legend>
              <select
                {...register("senderdistrict")}
                defaultValue="Pick a district"
                className="select"
              >
                <option disabled={true}>Pick a district</option>

                {districtByRegion(senderRegion).map((r, index) => (
                  <option key={index} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </fieldset>

            {/* Sender address */}
            <label className="label mt-4">Sender address</label>
            <input
              type="text"
              {...register("Senderaddress")}
              className="input w-full"
              placeholder="Sender address"
            />

            {/* Sender phone*/}
            <label className="label mt-4">Sender phone no</label>
            <input
              type="namber"
              {...register("Senderphone")}
              className="input w-full"
              placeholder="Sender phone"
            />

            {/* picup instruction*/}
            <label className="label mt-4">picup instruction</label>
            <input
              type="text 3xl"
              {...register("picupinstruction")}
              className="input w-full  h-20 "
              placeholder="picup instruction"
            />
          </fieldset>

          {/* recever detels */}
          <fieldset className="fieldset">
            <h2 className="text-2xl font-semibold">recever detels</h2>

            {/* recever Name */}
            <label className="label">recever Name</label>
            <input
              type="text"
              {...register("receverName")}
              className="input w-full"
              placeholder="recever Name"
            />

            {/* recever email */}
            <label className="label">recever email</label>
            <input
              type="text"
              {...register("receveremail")}
              className="input w-full"
              placeholder="recever email"
            />

            {/* recever region */}
            <fieldset className="fieldset">
              <legend className="fieldset-legend"> recever region</legend>
              <select
                {...register("receverRegion")}
                defaultValue="Pick a region"
                className="select"
              >
                <option disabled={true}>Pick a region</option>

                {regions.map((r, index) => (
                  <option key={index} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </fieldset>

            {/* recever district */}
            <fieldset className="fieldset">
              <legend className="fieldset-legend"> recever district</legend>
              <select
                {...register("receverdistrict")}
                defaultValue="Pick a district"
                className="select"
              >
                <option disabled={true}>Pick a district</option>

                {districtByRegion(receverRegion).map((d, index) => (
                  <option key={index} value={d}>{d}</option>
                ))}
              </select>
            </fieldset>

            {/* recever address */}
            <label className="label mt-4">recever address</label>
            <input
              type="text"
              {...register("receveraddress")}
              className="input w-full"
              placeholder="recever address"
            />

            {/* recever phone*/}
            <label className="label mt-4">recever phone no</label>
            <input
              type="namber"
              {...register("receverphone")}
              className="input w-full"
              placeholder="recever phone"
            />

            {/* picup instruction*/}
            <label className="label mt-4">picup instruction</label>
            <input
              type="text 3xl"
              {...register("picupinstruction")}
              className="input w-full  h-20 "
              placeholder="picup instruction"
            />
          </fieldset>
        </div>

        <input
          type="submit"
          className="btn btn-primary w-full text-black"
          value="seand parcel"
        />
      </form>
    </div>
  );
};

export default SentParcel;
