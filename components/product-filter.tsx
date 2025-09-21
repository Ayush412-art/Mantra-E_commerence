"use client";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Checkbox } from "./ui/checkbox";
import filters from "@/config/filters";
import { useSearchParams, useRouter } from "next/navigation";

const ProductFilter = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const updateQueryParam = (id: string, value: string, checked: boolean) => {
    const params = new URLSearchParams(searchParams.toString());

    if (checked) {
      params.append(id, value);
    } else {
      const values = params.getAll(id).filter((v) => v !== value);
      params.delete(id);
      values.forEach((v) => params.append(id, v));
    }

    router.push(`?${params.toString()}`);
  };
  return (
    <>
      <div className="sticky space-y-2">
        {filters.map((value, idx) => (
          <div key={idx}>
          <Accordion type="single" collapsible key={idx}>
            <AccordionItem value={`item-${idx}`}>
              <AccordionTrigger>
                <p className="text-sm font-bold">{value.name}</p>
                <span className=""></span>
              </AccordionTrigger >
              <AccordionContent>
                {value.options?.map((opt) => {
                  const isChecked = searchParams
                    .getAll(value.id)
                    .includes(String(opt.value));

                  return (
                    <div
                      key={opt.value}
                      className="flex space-x-2 space-y-2.5 "
                    >
                      <Checkbox
                        id={`${value.id}-${opt.value}`}
                        checked={isChecked}
                        onCheckedChange={(checked) =>
                          updateQueryParam(
                            value.id,
                            opt.value as string,
                            Boolean(checked)
                          )
                        }
                        className="p-2"
                      />
                      <label
                        htmlFor={`${value.id}-${opt.value}`}
                        className="text-sm capitalize text-center"
                      >
                        {opt.label}
                      </label>
                    </div>
                  );
                })}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
         {idx !== filters.length && <hr className="border-t border-gray-700" />}
          </div>
        ))}
      </div>
    </>
  );
};
export default ProductFilter;
