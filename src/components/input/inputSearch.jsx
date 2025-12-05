import { Search } from "lucide-react";
import { Input } from "./input";
import { useState } from "react";

export const InputSearch = () => {
  const [value, setValue] = useState("");

  const handleCurrentChange = (e) => {
    let value_ = e.target.value;
    setValue(value_);
  };

  return (
    <div className="flex gap-2">
      <Input
        type={"text"}
        placeholder={"Digite..."}
        value={value}
        onChange={handleCurrentChange}
      />
      <button className="bg-blue-600 rounded">
        <Search />
      </button>
    </div>
  );
};
