/*
 *   Copyright (c) 2024 2023 Celadon Development LLC
 *   All rights reserved.
 *   Author Aliaksandr Ziabko <aliaksandr.ziabko@celadonsoft.com>
 */
import React, { useState } from "react";
import { StringInputProps, set, PatchEvent } from "sanity";
import styles from "./colorSelect.module.scss";

interface ColorOption {
  title: string;
  value: string;
  colorCode: string;
}

const colors: ColorOption[] = [
  { title: "Red", value: "--color-red", colorCode: "#ff3b30" },
  { title: "Orange", value: "--color-orange", colorCode: "#ff9500" },
  { title: "Yellow", value: "--color-yellow", colorCode: "#fc0" },
  { title: "Green", value: "--color-green", colorCode: "#34c759" },
  { title: "Mint", value: "--color-mint", colorCode: "#00c7be" },
  { title: "Teal", value: "--color-teal", colorCode: "#30b0c7" },
  { title: "Cyan", value: "--color-cyan", colorCode: "#32ade6" },
  { title: "Blue", value: "--color-blue", colorCode: "#007aff" },
  { title: "Indigo", value: "--color-indigo", colorCode: "#5856d6" },
  { title: "Purple", value: "--color-purple", colorCode: "#af52de" },
  { title: "Pink", value: "--color-pink", colorCode: "#ff2d55" },
];

const ColorSelect = (props: StringInputProps) => {
  const { value, onChange, schemaType } = props;
  const [isOpen, setIsOpen] = useState(false);

  const handleChange = (selectedValue: string) => {
    const patchEvent = PatchEvent.from(set(selectedValue));
    onChange(patchEvent);
    setIsOpen(false);
  };

  // Функция для получения цвета по значению
  const getColorOption = (value: string) => {
    return (schemaType.options?.list as ColorOption[]).find(
      (color) => color.value === value
    );
  };

  const selectedColor = value ? getColorOption(value) : undefined;

  return (
    <div className={styles.customSelect}>
      <div
        className={styles.selectedOption}
        onClick={() => setIsOpen(!isOpen)}
        style={{
          backgroundColor: selectedColor ? selectedColor.colorCode : "#fff",
        }}
      >
        {selectedColor ? selectedColor.title : "Select color"}
      </div>
      {isOpen && (
        <div className={styles.optionsList}>
          {(schemaType.options?.list as ColorOption[]).map((color) => (
            <div
              key={color.value}
              className={styles.option}
              onClick={() => handleChange(color.value)}
              style={{ backgroundColor: color.colorCode, color: "#fff" }}
            >
              {color.title}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ColorSelect;
