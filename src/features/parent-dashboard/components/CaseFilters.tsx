"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";


import {
  SUBJECT_OPTIONS,
  LEVEL_OPTIONS,

  BUDGET_OPTIONS,
} from "@/constants/case-options";

import { useAppDispatch, useAppSelector } from "@/store/hooks";

import {
  setSearch, setSubject,
  setLevel, resetFilters
} from "@/store/slices/caseFilterSlice";
import IconButton from "@/molecules/IconButton";


import { Search, RotateCcw } from "lucide-react";
import FormSelect from "@/atoms/Select";

import FormInput from "@/atoms/Input";

export default function CaseFilters() {
  const router = useRouter();

  const dispatch = useAppDispatch();


  const caseFilter =
    useAppSelector(
      (state) =>
        state.caseFilter
    );



  // const [title, setTitle] =
  //   useState("");

  function applyFilter() {
    router.push(
      `/dashboard/parent?title=${caseFilter.search}&subject=${caseFilter.subject}&level=${caseFilter.level}`
    );
  }

  function resetHandle() {
    dispatch(resetFilters());
    router.push(
      `/dashboard/parent?title=${""}&subject=${""}&level=${""}`
    );
  }

  return (
    <div className="rounded-xl border bg-white p-4">
      <div className="grid gap-4 md:grid-cols-4">
          <FormInput 
           placeholder="Search title"
          value={caseFilter.search}
          onChange={(e) =>
            dispatch(setSearch(e.target.value))
          }
          ></FormInput>


        <FormSelect

          value={caseFilter.subject}
          onChange={(e) =>
            dispatch(setSubject(e.target.value))
          }

        >
          <option value="">
            All Subjects
          </option>

          {

            SUBJECT_OPTIONS.map(
              (subject) => (
                <option
                  key={subject}
                  value={subject}
                >
                  {subject}
                </option>
              )
            )}
        </FormSelect>



        <FormSelect

          value={caseFilter.level}
          onChange={(e) =>
            dispatch(setLevel(e.target.value))
          }
        >
          <option value="">
            All Levels
          </option>

          {
            LEVEL_OPTIONS.map(
              (level) => (
                <option
                  key={level}
                  value={level}
                >
                  {level}
                </option>
              )
            )}

        </FormSelect>
        {/* <button
          onClick={applyFilter}
          className="rounded-xl bg-black text-white"
        >
          Search
        </button> */}

        <IconButton
          icon={<Search size={18} />}
          onClick={applyFilter}
          iconPosition="right"
          className="w-fit"
        >
          Search
        </IconButton>

        {/* <IconButton  ></IconButton> */}

        <IconButton
          variant="danger"
          icon={<RotateCcw size={18} />}
          onClick={resetHandle}
          iconPosition="right"
          className="w-fit"

        >
          Reset
        </IconButton>


      </div>
    </div>
  );
}