import { ChangeEventHandler } from "react";

interface IDashboardProps { inputName: string; handleChange: ChangeEventHandler<HTMLInputElement>; }
const Dashboard = ({ inputName, handleChange }: IDashboardProps) => {
  return (
    <form
      className="flex flex-col gap-4 bg-primary-10 text-white"
      onSubmit={(e) => e.preventDefault()}
    >
      <div>
        <label className="font-bold">Class Name</label>
        <input
          name={inputName}
          className="w-full"
          type="text"
          value={inputName}
          onChange={handleChange}
        />
      </div>
    </form>
  );
};


export default Dashboard;
