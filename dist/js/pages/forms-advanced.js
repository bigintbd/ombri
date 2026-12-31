(() => {
  // src/js/pages/forms-advanced.js
  var { dateRange, dom, toast } = window.Ombri;
  var TODAY = new Date(2026, 11, 20);
  dateRange(dom.$("#faRange"), {
    from: new Date(2026, 11, 7),
    to: TODAY,
    today: TODAY,
    onChange: ({ label }) => toast(`Report period: ${label}`)
  });
  var PLACES = {
    "United Kingdom": { England: ["Leeds", "London", "Manchester"], Scotland: ["Edinburgh", "Glasgow"], Wales: ["Cardiff", "Swansea"] },
    Netherlands: { "North Holland": ["Amsterdam", "Haarlem"], "South Holland": ["Rotterdam", "The Hague", "Leiden"] },
    "United States": { "New Jersey": ["Newark", "Jersey City"], California: ["Los Angeles", "San Francisco", "San Diego"] },
    Australia: { "New South Wales": ["Sydney", "Newcastle"], Victoria: ["Melbourne", "Geelong"] }
  };
  var country = dom.$("#csCountry");
  var region = dom.$("#csRegion");
  var city = dom.$("#csCity");
  var out = dom.$("#csOut");
  if (country && region && city) {
    const fill = (select, items, empty) => {
      select.replaceChildren(new Option(empty, ""), ...items.map((v) => new Option(v, v)));
      select.disabled = items.length === 0;
    };
    const say = () => {
      const parts = [city.value, region.value, country.value].filter(Boolean);
      out.textContent = `Ships to: ${parts.length ? parts.join(", ") : "nowhere yet"}.`;
    };
    fill(country, Object.keys(PLACES), "Choose a country");
    country.disabled = false;
    country.addEventListener("change", () => {
      const regions = country.value ? Object.keys(PLACES[country.value]) : [];
      fill(region, regions, country.value ? "Choose a region" : "Choose a country first");
      fill(city, [], "Choose a region first");
      say();
    });
    region.addEventListener("change", () => {
      const cities = region.value ? PLACES[country.value][region.value] : [];
      fill(city, cities, region.value ? "Choose a city" : "Choose a region first");
      say();
    });
    city.addEventListener("change", say);
  }
  var sigState = dom.$("#sigState");
  dom.$("[data-signature]").addEventListener("ombri:signature", (e) => {
    const { empty, typed } = e.detail;
    sigState.textContent = empty ? "Not signed yet" : typed ? "Signed by typing" : "Signed";
    sigState.classList.toggle("text-positive", !empty);
  });
  var cropBox = dom.$("#faCrop");
  var cropSize = dom.$("#faCropSize");
  cropBox.addEventListener("ombri:crop", (e) => {
    const { w, h } = e.detail;
    cropSize.textContent = `${w} \xD7 ${h} pixels from the original`;
  });
  var pickedUrl = "";
  dom.$("#faCropFile").addEventListener("change", (e) => {
    const f = e.target.files[0];
    if (!f) return;
    if (!f.type.startsWith("image/")) {
      toast("That isn\u2019t a picture");
      return;
    }
    if (pickedUrl) URL.revokeObjectURL(pickedUrl);
    pickedUrl = URL.createObjectURL(f);
    window.Ombri.crop(cropBox).setImage(pickedUrl);
    toast(`${f.name} is ready to crop`);
  });
  dom.$("#faCropSave").addEventListener("click", async () => {
    const blob = await window.Ombri.crop(cropBox).toBlob();
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = Object.assign(document.createElement("a"), { href: url, download: "cropped.png" });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1e3);
    toast("cropped.png saved");
  });
})();
