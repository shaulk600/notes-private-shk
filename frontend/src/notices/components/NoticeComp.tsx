import { Divider, Grid } from "@mui/material";
import React, { useEffect, useState, type PropsWithChildren } from "react";

type NoticeComponent = {
  id_notice: string;
  text_free: string;
  title: string;
  date: string;
};
const NoticeComp = (notes: NoticeComponent[] | null) => {
  
  const [noticeOne, setNoticeOne] = useState<NoticeComponent | null>(null);
  const [notes, setNotes] = useState<NoticeComponent[] | null>(null);
  
  useEffect(() => {
    if (notes) {
      setNoticeOne(notes[0]);
    }
  }, [notes]);

  return (
    <Grid container>
    
        <Divider title="tt-menu" />
        <h1>{noticeOne?.title}</h1>

        {notes && (
          // < 
          // />
        )}
     
    </Grid>
  );
}

export default NoticeComp;