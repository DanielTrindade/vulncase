-- Similaridade por trigramas para apontar possíveis duplicatas pelo título (issue #50).
-- pg_trgm acompanha o PostgreSQL e é uma extensão confiável: o dono do banco pode criá-la.
CREATE EXTENSION IF NOT EXISTS pg_trgm;
