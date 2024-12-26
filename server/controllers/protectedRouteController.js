export const protectedRouteController = (req, res) => {
  res.status(200).json({ message: "You have access to this protected route!" });
};
