import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import Link from "next/link";

interface NotFoundProps {
  mainText: string;
}

export function NotFound({ mainText }: NotFoundProps) {
  return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <Card className="text-white bg-[#522b2b] border-zinc-800 w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-6xl font-bold text-zinc-600 text-center">
            404
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-2">
          <p className="font-semibold">{mainText}</p>
        </CardContent>
        <CardFooter>
          <Button asChild variant="outline" className="w-full">
            <Link href={"/"}>На головну</Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
