export const Header = ({ title = "" }) => {
  return (
    <div>
      <div className="flex w-full justify-between border-b-2 border-gray-600 pb-4 items-center">
        <div>
          <label className="text-4xl">{title}</label>
        </div>
        <div>
          <button className="bg-green-500">Login</button>
        </div>
      </div>
    </div>
  );
};
