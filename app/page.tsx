import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center">
      Hello World
      <Button>Click me</Button>
    </div>
  );
}
