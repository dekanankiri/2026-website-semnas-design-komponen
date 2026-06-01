import * as React from "react";
import Box from "@mui/material/Box";
import Collapse from "@mui/material/Collapse";
import IconButton from "@mui/material/IconButton";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import LinkIcon from "@mui/icons-material/Link";
import Link from "@mui/material/Link";
import List from "@mui/material/List";
import { JadwalKegiatan, JadwalKegiatanAttributes } from "@/interfaces";
import { ListItem } from "@mui/material";


interface JadwalKegiatanProps {
  jadwalKegiatanData: JadwalKegiatan[];
}

function Row(props: { row: JadwalKegiatan, index: number }) {
  const { row, index } = props;
  const [open, setOpen] = React.useState(false);

  return (
    <React.Fragment>
      <TableRow
        sx={{ "& > *": { borderBottom: "unset" } }}
      >
        <TableCell>
          <IconButton
            aria-label="expand row"
            size="small"
            onClick={() => setOpen(!open)}
          >
            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        </TableCell>
        <TableCell component="th" scope="row">
          {index + 1}
        </TableCell>
        <TableCell align="center">{row.attributes.subtema}</TableCell>
        <TableCell align="center">{row.attributes.is_online ? 'Online' : 'Offline'}</TableCell>
        <TableCell align="center">{row.attributes.kode_ruang}</TableCell>
        <TableCell align="center">{row.attributes.moderator}</TableCell>
        <TableCell align="center">
          {row.attributes.tautan ? (
            <Link href={row.attributes.tautan} target="_blank">
              <IconButton aria-label="link" color="success">
                <LinkIcon />
              </IconButton>
            </Link>
          ) : (
            " "
          )}
        </TableCell>
      </TableRow>
      <TableRow>
        <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={7}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box sx={{ margin: 1 }}>
              <Table size="small" aria-label="artikel">
                <TableHead>
                  <TableRow>
                    <TableCell align="center">No</TableCell>
                    <TableCell align="center">ID Submission</TableCell>
                    <TableCell align="center">Judul Artikel</TableCell>
                    <TableCell align="center">Penulis</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {row.attributes.artikel.map((artikelRow, index) => (
                    <TableRow key={index}>
                      <TableCell component="th" scope="row" align="center">
                        {index + 1}
                      </TableCell>
                      <TableCell align="center">
                        {artikelRow.submission_id}
                      </TableCell>
                      <TableCell align="left">
                        {artikelRow.judul_artikel}
                      </TableCell>
                      <TableCell align="left">
                        <List>
                          {artikelRow.penulis.map((listPenulis, i) => (
                            <ListItem key={i}>{listPenulis.nama_penulis}</ListItem>
                          ))}
                        </List>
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


export default function JadwalKegiatanTable({
  jadwalKegiatanData,
}: JadwalKegiatanProps) {
  return (
    <TableContainer component={Paper}>
      <Table aria-label="collapsible table">
        <TableHead>
          <TableRow>
            <TableCell />
            <TableCell>#</TableCell>
            <TableCell align="center">Subtema</TableCell>
            <TableCell align="center">Status</TableCell>
            <TableCell align="center">Kode Ruang</TableCell>
            <TableCell align="center">Moderator</TableCell>
            <TableCell align="center">Link</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {jadwalKegiatanData
            ?.slice()
            .sort((a, b) => a.attributes.kode_ruang.localeCompare(b.attributes.kode_ruang))
            .map((row, index) => (
              <Row key={row.id} index={index} row={row} />
            ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
