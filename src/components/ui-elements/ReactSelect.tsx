// components/ui-elements/ReactSelect.tsx

"use client";

import Select from "react-select";
import { Props as SelectProps } from "react-select";

export default function ReactSelect(props: SelectProps<any>) {
  return <Select {...props} />;
}
