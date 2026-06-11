const [search, setSearch] = useState("");
const filteredProperties = properties.filter(
  (property) =>
    property.city
      .toLowerCase()
      .includes(search.toLowerCase())
);