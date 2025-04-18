import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Attachment } from "../../apis/types";


export interface MailType {
    id: number;
    key: number;
    sender: string;
    email: string;
    subject: string;
    message: string;
    time: string;
    tag: string;
    starred: boolean;
    attachments?: Attachment[]
};

interface MailState {
    activeMail: MailType | null
}

const initialState: MailState = {
    activeMail: null
}

const mailSlice = createSlice({
    name: 'mailSlice',
    initialState,
    reducers: {
        storeActiveMail: (state, action: PayloadAction<MailType | null>) => {
            state.activeMail = action.payload;
        }
    }
})

export const {
    storeActiveMail
} = mailSlice.actions;

export default mailSlice.reducer;