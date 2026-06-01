import { Key, ReactNode, useEffect } from "react";

import Collapse from "@mui/material/Collapse";
import {
  TableContainer,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Box,
  IconButton,
  Link,
  List,
  ListItem,
} from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import { LinkIcon } from "@heroicons/react/24/outline";
import React from "react";
import Heading from "../Typography/Heading";
import { BestPaper } from "@/interfaces/dokumentasi-interface";
import { useWebsite } from "@/contexts/WebsiteContext";

interface CardBestPaperProps {
  rows: BestPaper[];
}

function Row(props: { row: BestPaper }) {
  const { row } = props;
  const [open, setOpen] = React.useState(true);

  return (
    <React.Fragment>
      <TableRow
        className="bg-coklat-50"
        sx={{ "& > *": { borderBottom: "unset" } }}
      >
        <TableCell onClick={() => setOpen(!open)} className="cursor-pointer">
          <div className="flex items-center gap-x-4 w-full">
            <IconButton aria-label="expand row" size="small">
              {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
            </IconButton>
            <p className="text-lg">{row.subtema}</p>
          </div>
        </TableCell>
      </TableRow>
      <TableRow>
        <TableCell style={{ paddingBottom: 0, paddingTop: 0 }}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box sx={{ margin: 1 }}>
              {/* <Typography variant="h6" gutterBottom component="div">
                Rincian
              </Typography> */}
              <Table
                size="medium"
                aria-label="artikel"
                style={{ tableLayout: "fixed" }}
              >
                <TableHead>
                  <TableRow>
                    <TableCell align="center" sx={{fontSize: "16px"}}>No</TableCell>
                    <TableCell align="center" sx={{fontSize: "16px"}} colSpan={3}>
                      ID Submission
                    </TableCell>
                    <TableCell align="center" sx={{fontSize: "16px"}} colSpan={5}>
                      Judul Artikel
                    </TableCell>
                    <TableCell align="center" sx={{fontSize: "16px"}} colSpan={5}>
                      Penulis
                    </TableCell>
                    <TableCell align="center" sx={{fontSize: "16px"}} colSpan={3}>
                      Tautan
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {row.artikel.map((item, index) => (
                    <TableRow sx={{ "& > *": { borderBottom: "unset" } }}>
                      <TableCell align="center" sx={{fontSize: "16px"}}>{index + 1}</TableCell>
                      <TableCell align="center" sx={{fontSize: "16px"}} colSpan={3}>
                        {item.submission_id}
                      </TableCell>
                      <TableCell align="left" sx={{fontSize: "16px"}} colSpan={5}>
                        {item.judul_artikel}
                      </TableCell>
                      <TableCell
                        align="left"
                        colSpan={5}
                        dangerouslySetInnerHTML={{ __html: item.penulis }}
                      ></TableCell>
                      <TableCell align="center" colSpan={3}>
                        <Link href={item.link_artikel} target="_blank">
                          {/* <a href={row.link} placeholder={row.link} target="_blank"> */}
                          <div className="flex justify-center">
                            <LinkIcon className="text-hijau  w-[30px]" />
                          </div>

                          {/* </a> */}
                        </Link>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
    </React.Fragment>
  );
}

export default function CardBestPaper({ rows }: CardBestPaperProps) {
  const { currentWebsite } = useWebsite();
  return (
    currentWebsite && (
      <div className="p-5 w-11/12 md:w-8/12 mx-auto grid grid-cols-1 gap-5 mb-6">
        <Heading
          text="Best Paper"
          textColor={
            currentWebsite.attributes.palet_warna.data.attributes.text_color
          }
          bgColor={
            currentWebsite.attributes.palet_warna.data.attributes
              .highlight_color
          }
        />
        <TableContainer
          component={Paper}
          sx={{
            "& .MuiTableCell-root,  .MuiTypography-root": {
              fontFamily: "Montserrat",
            },
          }}
          className="overflow-auto relative z-10 mt-4"
        >
          <Table aria-label="collapsible table" sx={{minWidth: "630px"}}>
            <TableBody>
              {rows.map((row) => (
                <Row key={row.id} row={row} />
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </div>
    )
  );
}
