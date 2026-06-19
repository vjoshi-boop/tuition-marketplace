import { createSlice } from "@reduxjs/toolkit";

type CaseFilterState = {
  search: string;
  subject: string;
  level: string;
  status: string;
};

const initialState: CaseFilterState = {
  search: "",
  subject: "",
  level: "",
  status: "",
};

const caseFilterSlice =
  createSlice({
    name: "caseFilter",

    initialState,

    reducers: {
      setSearch: (
        state,
        action
      ) => {
        state.search =
          action.payload;
      },

      setSubject: (
        state,
        action
      ) => {
        state.subject =
          action.payload;
      },

      setLevel: (
        state,
        action
      ) => {
        state.level =
          action.payload;
      },

      setStatus: (
        state,
        action
      ) => {
        state.status =
          action.payload;
      },

      resetFilters: (
        state
      ) => {
        state.search = "";
        state.subject = "";
        state.level = "";
        state.status = "";
      },
    },
  });

export const {
  setSearch,
  setSubject,
  setLevel,
  setStatus,
  resetFilters,
} =
  caseFilterSlice.actions;

export default caseFilterSlice.reducer;