import { DataChat } from "@/components/dashboard-components/data-chart";
import { DataGrid } from "@/components/dashboard-components/data-grid";

export default function Home() {
  return (
    <div className=" max-w-screen-2xl mx-auto w-full pb-10 -mt-24 !z-10">
     <DataGrid/>
     <DataChat/>
    </div>
  );
}
