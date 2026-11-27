import { prisma } from "../prisma.js";

export const getProgramas = async (req, res) => {
  const programas = await prisma.tbl_programas.findMany();
  res.json(programas);
};

export const getPrograma = async (req, res) => {
  const { id } = req.params;
  const programa = await prisma.tbl_programas.findUnique({
    where: { fld_id: Number(id) },
  });
  if (!programa) {
    return res.status(404).json({ message: "Programa no encontrado" });
  }
  res.json(programa);
};

export const postPrograma = async (req, res) => {
  const data = req.body;
  const programa = await prisma.tbl_programas.create({
    data: {
      fld_nombre: data.nombre,
      fld_descripcion: data.descripcion,
    },
  });

  return res.status(201).json(programa);
};

export const putPrograma = async (req, res) => {
  const { id } = req.params;
  const data = req.body;
  try {
    const programa = await prisma.tbl_programas.update({
      where: { fld_id: Number(id) },
      data: {
        fld_nombre: data.nombre,
        fld_descripcion: data.descripcion,
      },
    });
    res.json(programa);
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ message: "Programa no encontrado" });
    }
    throw error;
  }
};

export const deletePrograma = async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.tbl_programas.delete({
      where: { fld_id: Number(id) },
    });
    return res.json({ message: "Programa eliminado correctamente" });
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ message: "Programa no encontrado" });
    }
    throw error;
  }
};
