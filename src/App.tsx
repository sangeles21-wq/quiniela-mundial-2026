import { useState, useMemo, useEffect } from "react";

const DATA = {"participants":["IÑAKI","MAO","CAROS","BAÑOS","PINEDA","IARF","POTTER","JOHAN","LOKO","SANTOS M","CHAVITA","AXEL","MAJO","DAVID R","SALO","SU MAJESTAD IMPERIAL","PROFE","ROJO","JONATHAN","LUCIO","AGUSTÍN","HMNO CANO"],"scores_init":{"IÑAKI":0,"MAO":0,"CAROS":0,"BAÑOS":0,"PINEDA":0,"IARF":0,"POTTER":0,"JOHAN":0,"LOKO":0,"SANTOS M":0,"CHAVITA":0,"AXEL":0,"MAJO":0,"DAVID R":0,"SALO":0,"SU MAJESTAD IMPERIAL":0,"PROFE":0,"ROJO":0,"JONATHAN":0,"LUCIO":0,"AGUSTÍN":0,"HMNO CANO":0},"games":[{"num":1,"date":"Jue 11 Jun","local":"MÉXICO","visitor":"SUDÁFRICA","result":"x","predictions":{"IÑAKI":"L","MAO":"L","CAROS":"L","BAÑOS":"L","PINEDA":"L","IARF":"L","POTTER":"L","JOHAN":"L","LOKO":"L","SANTOS M":"L","CHAVITA":"L","AXEL":"E","MAJO":"L","DAVID R":"L","SALO":"L","SU MAJESTAD IMPERIAL":"L","PROFE":"L","ROJO":"L","JONATHAN":"L","LUCIO":"L","AGUSTÍN":"L","HMNO CANO":"L"}},{"num":2,"date":"Jue 11 Jun","local":"COREA DEL SUR","visitor":"REP. CHECA","result":"x","predictions":{"IÑAKI":"L","MAO":"V","CAROS":"E","BAÑOS":"L","PINEDA":"L","IARF":"E","POTTER":"E","JOHAN":"L","LOKO":"V","SANTOS M":"L","CHAVITA":"E","AXEL":"L","MAJO":"L","DAVID R":"L","SALO":"L","SU MAJESTAD IMPERIAL":"L","PROFE":"E","ROJO":"L","JONATHAN":"E","LUCIO":"E","AGUSTÍN":"V","HMNO CANO":"E"}},{"num":3,"date":"Jue 18 Jun","local":"REP. CHECA","visitor":"SUDÁFRICA","result":"x","predictions":{"IÑAKI":"V","MAO":"L","CAROS":"L","BAÑOS":"E","PINEDA":"V","IARF":"L","POTTER":"L","JOHAN":"L","LOKO":"E","SANTOS M":"L","CHAVITA":"L","AXEL":"E","MAJO":"E","DAVID R":"L","SALO":"L","SU MAJESTAD IMPERIAL":"E","PROFE":"L","ROJO":"E","JONATHAN":"L","LUCIO":"L","AGUSTÍN":"L","HMNO CANO":"L"}},{"num":4,"date":"Jue 18 Jun","local":"MÉXICO","visitor":"COREA DEL SUR","result":"x","predictions":{"IÑAKI":"L","MAO":"E","CAROS":"L","BAÑOS":"L","PINEDA":"L","IARF":"L","POTTER":"L","JOHAN":"L","LOKO":"E","SANTOS M":"L","CHAVITA":"L","AXEL":"L","MAJO":"V","DAVID R":"V","SALO":"V","SU MAJESTAD IMPERIAL":"L","PROFE":"L","ROJO":"V","JONATHAN":"E","LUCIO":"L","AGUSTÍN":"L","HMNO CANO":"L"}},{"num":5,"date":"Mié 24 Jun","local":"SUDÁFRICA","visitor":"COREA DEL SUR","result":"x","predictions":{"IÑAKI":"E","MAO":"V","CAROS":"V","BAÑOS":"V","PINEDA":"V","IARF":"V","POTTER":"V","JOHAN":"V","LOKO":"V","SANTOS M":"V","CHAVITA":"E","AXEL":"V","MAJO":"V","DAVID R":"V","SALO":"V","SU MAJESTAD IMPERIAL":"V","PROFE":"V","ROJO":"V","JONATHAN":"V","LUCIO":"V","AGUSTÍN":"V","HMNO CANO":"V"}},{"num":6,"date":"Mié 24 Jun","local":"REP. CHECA","visitor":"MÉXICO","result":"x","predictions":{"IÑAKI":"V","MAO":"L","CAROS":"E","BAÑOS":"V","PINEDA":"V","IARF":"E","POTTER":"V","JOHAN":"E","LOKO":"L","SANTOS M":"V","CHAVITA":"V","AXEL":"L","MAJO":"E","DAVID R":"L","SALO":"V","SU MAJESTAD IMPERIAL":"E","PROFE":"V","ROJO":"V","JONATHAN":"E","LUCIO":"V","AGUSTÍN":"V","HMNO CANO":"V"}},{"num":7,"date":"Vie 12 Jun","local":"CANADA","visitor":"BOSNIA Y HERZ","result":"x","predictions":{"IÑAKI":"L","MAO":"E","CAROS":"L","BAÑOS":"L","PINEDA":"L","IARF":"L","POTTER":"E","JOHAN":"V","LOKO":"V","SANTOS M":"L","CHAVITA":"L","AXEL":"E","MAJO":"L","DAVID R":"V","SALO":"L","SU MAJESTAD IMPERIAL":"L","PROFE":"E","ROJO":"E","JONATHAN":"L","LUCIO":"L","AGUSTÍN":"V","HMNO CANO":"E"}},{"num":8,"date":"Sáb 13 Jun","local":"QATAR","visitor":"SUIZA","result":"x","predictions":{"IÑAKI":"V","MAO":"V","CAROS":"V","BAÑOS":"V","PINEDA":"V","IARF":"V","POTTER":"V","JOHAN":"V","LOKO":"V","SANTOS M":"V","CHAVITA":"V","AXEL":"L","MAJO":"V","DAVID R":"V","SALO":"V","SU MAJESTAD IMPERIAL":"V","PROFE":"V","ROJO":"V","JONATHAN":"V","LUCIO":"E","AGUSTÍN":"V","HMNO CANO":"V"}},{"num":9,"date":"Jue 18 Jun","local":"SUIZA","visitor":"BOSNIA Y HERZ","result":"x","predictions":{"IÑAKI":"L","MAO":"L","CAROS":"L","BAÑOS":"L","PINEDA":"L","IARF":"L","POTTER":"L","JOHAN":"L","LOKO":"E","SANTOS M":"L","CHAVITA":"L","AXEL":"E","MAJO":"E","DAVID R":"L","SALO":"L","SU MAJESTAD IMPERIAL":"E","PROFE":"L","ROJO":"L","JONATHAN":"L","LUCIO":"E","AGUSTÍN":"E","HMNO CANO":"E"}},{"num":10,"date":"Jue 18 Jun","local":"CANADA","visitor":"QATAR","result":"x","predictions":{"IÑAKI":"L","MAO":"L","CAROS":"L","BAÑOS":"L","PINEDA":"V","IARF":"L","POTTER":"L","JOHAN":"E","LOKO":"V","SANTOS M":"E","CHAVITA":"L","AXEL":"L","MAJO":"L","DAVID R":"L","SALO":"L","SU MAJESTAD IMPERIAL":"L","PROFE":"L","ROJO":"L","JONATHAN":"L","LUCIO":"L","AGUSTÍN":"L","HMNO CANO":"L"}},{"num":11,"date":"Mié 24 Jun","local":"SUIZA","visitor":"CANADA","result":"x","predictions":{"IÑAKI":"E","MAO":"L","CAROS":"V","BAÑOS":"E","PINEDA":"L","IARF":"E","POTTER":"E","JOHAN":"E","LOKO":"L","SANTOS M":"L","CHAVITA":"E","AXEL":"E","MAJO":"E","DAVID R":"L","SALO":"E","SU MAJESTAD IMPERIAL":"E","PROFE":"E","ROJO":"L","JONATHAN":"E","LUCIO":"E","AGUSTÍN":"L","HMNO CANO":"E"}},{"num":12,"date":"Mié 24 Jun","local":"BOSNIA Y HERZ","visitor":"QATAR","result":"x","predictions":{"IÑAKI":"L","MAO":"L","CAROS":"L","BAÑOS":"V","PINEDA":"L","IARF":"L","POTTER":"L","JOHAN":"L","LOKO":"L","SANTOS M":"E","CHAVITA":"L","AXEL":"V","MAJO":"L","DAVID R":"L","SALO":"V","SU MAJESTAD IMPERIAL":"L","PROFE":"L","ROJO":"E","JONATHAN":"L","LUCIO":"L","AGUSTÍN":"L","HMNO CANO":"L"}},{"num":13,"date":"Sáb 13 Jun","local":"BRASIL","visitor":"MARRUECOS","result":"x","predictions":{"IÑAKI":"L","MAO":"L","CAROS":"L","BAÑOS":"L","PINEDA":"L","IARF":"L","POTTER":"L","JOHAN":"V","LOKO":"V","SANTOS M":"L","CHAVITA":"L","AXEL":"E","MAJO":"L","DAVID R":"L","SALO":"E","SU MAJESTAD IMPERIAL":"L","PROFE":"L","ROJO":"L","JONATHAN":"E","LUCIO":"E","AGUSTÍN":"L","HMNO CANO":"E"}},{"num":14,"date":"Sáb 13 Jun","local":"HAITÍ","visitor":"ESCOCIA","result":"x","predictions":{"IÑAKI":"V","MAO":"V","CAROS":"L","BAÑOS":"V","PINEDA":"V","IARF":"V","POTTER":"V","JOHAN":"E","LOKO":"V","SANTOS M":"V","CHAVITA":"V","AXEL":"E","MAJO":"V","DAVID R":"E","SALO":"V","SU MAJESTAD IMPERIAL":"V","PROFE":"V","ROJO":"V","JONATHAN":"V","LUCIO":"V","AGUSTÍN":"V","HMNO CANO":"V"}},{"num":15,"date":"Vie 19 Jun","local":"ESCOCIA","visitor":"MARRUECOS","result":"x","predictions":{"IÑAKI":"V","MAO":"L","CAROS":"L","BAÑOS":"V","PINEDA":"V","IARF":"V","POTTER":"V","JOHAN":"V","LOKO":"V","SANTOS M":"L","CHAVITA":"E","AXEL":"V","MAJO":"E","DAVID R":"V","SALO":"V","SU MAJESTAD IMPERIAL":"V","PROFE":"E","ROJO":"L","JONATHAN":"V","LUCIO":"E","AGUSTÍN":"L","HMNO CANO":"V"}},{"num":16,"date":"Vie 19 Jun","local":"BRASIL","visitor":"HAITÍ","result":"x","predictions":{"IÑAKI":"L","MAO":"L","CAROS":"L","BAÑOS":"L","PINEDA":"L","IARF":"L","POTTER":"L","JOHAN":"L","LOKO":"L","SANTOS M":"L","CHAVITA":"L","AXEL":"L","MAJO":"L","DAVID R":"L","SALO":"L","SU MAJESTAD IMPERIAL":"L","PROFE":"L","ROJO":"L","JONATHAN":"L","LUCIO":"L","AGUSTÍN":"L","HMNO CANO":"L"}},{"num":17,"date":"Mié 24 Jun","local":"MARRUECOS","visitor":"HAITÍ","result":"x","predictions":{"IÑAKI":"L","MAO":"E","CAROS":"V","BAÑOS":"L","PINEDA":"L","IARF":"L","POTTER":"L","JOHAN":"L","LOKO":"L","SANTOS M":"E","CHAVITA":"L","AXEL":"L","MAJO":"L","DAVID R":"L","SALO":"L","SU MAJESTAD IMPERIAL":"L","PROFE":"L","ROJO":"V","JONATHAN":"L","LUCIO":"E","AGUSTÍN":"L","HMNO CANO":"L"}},{"num":18,"date":"Mié 24 Jun","local":"ESCOCIA","visitor":"BRASIL","result":"x","predictions":{"IÑAKI":"V","MAO":"V","CAROS":"V","BAÑOS":"V","PINEDA":"V","IARF":"V","POTTER":"V","JOHAN":"E","LOKO":"E","SANTOS M":"V","CHAVITA":"V","AXEL":"V","MAJO":"E","DAVID R":"V","SALO":"V","SU MAJESTAD IMPERIAL":"V","PROFE":"V","ROJO":"L","JONATHAN":"V","LUCIO":"V","AGUSTÍN":"V","HMNO CANO":"V"}},{"num":19,"date":"Vie 12 Jun","local":"EEUU","visitor":"PARAGUAY","result":"x","predictions":{"IÑAKI":"L","MAO":"L","CAROS":"E","BAÑOS":"L","PINEDA":"L","IARF":"L","POTTER":"L","JOHAN":"V","LOKO":"V","SANTOS M":"L","CHAVITA":"L","AXEL":"V","MAJO":"V","DAVID R":"E","SALO":"L","SU MAJESTAD IMPERIAL":"L","PROFE":"L","ROJO":"L","JONATHAN":"E","LUCIO":"E","AGUSTÍN":"L","HMNO CANO":"L"}},{"num":20,"date":"Sáb 13 Jun","local":"AUSTRALIA","visitor":"TURQUÍA","result":"x","predictions":{"IÑAKI":"V","MAO":"L","CAROS":"L","BAÑOS":"E","PINEDA":"L","IARF":"V","POTTER":"V","JOHAN":"V","LOKO":"V","SANTOS M":"L","CHAVITA":"E","AXEL":"E","MAJO":"V","DAVID R":"V","SALO":"L","SU MAJESTAD IMPERIAL":"V","PROFE":"L","ROJO":"L","JONATHAN":"V","LUCIO":"L","AGUSTÍN":"V","HMNO CANO":"L"}},{"num":21,"date":"Vie 19 Jun","local":"EEUU","visitor":"AUSTRALIA","result":"x","predictions":{"IÑAKI":"L","MAO":"E","CAROS":"L","BAÑOS":"E","PINEDA":"L","IARF":"L","POTTER":"L","JOHAN":"V","LOKO":"E","SANTOS M":"L","CHAVITA":"L","AXEL":"L","MAJO":"L","DAVID R":"L","SALO":"E","SU MAJESTAD IMPERIAL":"L","PROFE":"L","ROJO":"L","JONATHAN":"L","LUCIO":"E","AGUSTÍN":"L","HMNO CANO":"E"}},{"num":22,"date":"Vie 19 Jun","local":"TURQUÍA","visitor":"PARAGUAY","result":"x","predictions":{"IÑAKI":"L","MAO":"L","CAROS":"V","BAÑOS":"V","PINEDA":"V","IARF":"L","POTTER":"L","JOHAN":"L","LOKO":"V","SANTOS M":"V","CHAVITA":"L","AXEL":"E","MAJO":"E","DAVID R":"V","SALO":"V","SU MAJESTAD IMPERIAL":"V","PROFE":"V","ROJO":"E","JONATHAN":"V","LUCIO":"E","AGUSTÍN":"V","HMNO CANO":"V"}},{"num":23,"date":"Jue 25 Jun","local":"TURQUÍA","visitor":"EEUU","result":"x","predictions":{"IÑAKI":"E","MAO":"V","CAROS":"V","BAÑOS":"V","PINEDA":"V","IARF":"E","POTTER":"E","JOHAN":"L","LOKO":"L","SANTOS M":"V","CHAVITA":"V","AXEL":"E","MAJO":"L","DAVID R":"E","SALO":"V","SU MAJESTAD IMPERIAL":"E","PROFE":"V","ROJO":"E","JONATHAN":"V","LUCIO":"V","AGUSTÍN":"V","HMNO CANO":"V"}},{"num":24,"date":"Jue 25 Jun","local":"PARAGUAY","visitor":"AUSTRALIA","result":"x","predictions":{"IÑAKI":"L","MAO":"E","CAROS":"L","BAÑOS":"L","PINEDA":"L","IARF":"V","POTTER":"E","JOHAN":"L","LOKO":"L","SANTOS M":"L","CHAVITA":"L","AXEL":"L","MAJO":"E","DAVID R":"L","SALO":"L","SU MAJESTAD IMPERIAL":"L","PROFE":"L","ROJO":"L","JONATHAN":"L","LUCIO":"E","AGUSTÍN":"L","HMNO CANO":"E"}},{"num":25,"date":"Dom 14 Jun","local":"ALEMANIA","visitor":"CURAZAO","result":"x","predictions":{"IÑAKI":"L","MAO":"L","CAROS":"L","BAÑOS":"L","PINEDA":"L","IARF":"L","POTTER":"L","JOHAN":"L","LOKO":"L","SANTOS M":"L","CHAVITA":"L","AXEL":"L","MAJO":"L","DAVID R":"L","SALO":"L","SU MAJESTAD IMPERIAL":"L","PROFE":"L","ROJO":"L","JONATHAN":"L","LUCIO":"L","AGUSTÍN":"L","HMNO CANO":"L"}},{"num":26,"date":"Dom 14 Jun","local":"C. MARFIL","visitor":"ECUADOR","result":"x","predictions":{"IÑAKI":"E","MAO":"L","CAROS":"L","BAÑOS":"V","PINEDA":"V","IARF":"E","POTTER":"E","JOHAN":"L","LOKO":"E","SANTOS M":"V","CHAVITA":"E","AXEL":"V","MAJO":"E","DAVID R":"V","SALO":"V","SU MAJESTAD IMPERIAL":"E","PROFE":"E","ROJO":"E","JONATHAN":"E","LUCIO":"E","AGUSTÍN":"V","HMNO CANO":"E"}},{"num":27,"date":"Sáb 20 Jun","local":"ALEMANIA","visitor":"C. MARFIL","result":"x","predictions":{"IÑAKI":"L","MAO":"L","CAROS":"L","BAÑOS":"L","PINEDA":"L","IARF":"L","POTTER":"L","JOHAN":"L","LOKO":"V","SANTOS M":"L","CHAVITA":"L","AXEL":"L","MAJO":"E","DAVID R":"L","SALO":"L","SU MAJESTAD IMPERIAL":"L","PROFE":"L","ROJO":"L","JONATHAN":"L","LUCIO":"L","AGUSTÍN":"L","HMNO CANO":"L"}},{"num":28,"date":"Sáb 20 Jun","local":"ECUADOR","visitor":"CURAZAO","result":"x","predictions":{"IÑAKI":"L","MAO":"E","CAROS":"L","BAÑOS":"L","PINEDA":"L","IARF":"L","POTTER":"L","JOHAN":"E","LOKO":"L","SANTOS M":"E","CHAVITA":"L","AXEL":"L","MAJO":"L","DAVID R":"L","SALO":"L","SU MAJESTAD IMPERIAL":"L","PROFE":"L","ROJO":"L","JONATHAN":"L","LUCIO":"L","AGUSTÍN":"E","HMNO CANO":"L"}},{"num":29,"date":"Jue 25 Jun","local":"CURAZAO","visitor":"C. MARFIL","result":"x","predictions":{"IÑAKI":"V","MAO":"V","CAROS":"V","BAÑOS":"E","PINEDA":"V","IARF":"V","POTTER":"V","JOHAN":"V","LOKO":"V","SANTOS M":"L","CHAVITA":"V","AXEL":"E","MAJO":"V","DAVID R":"V","SALO":"V","SU MAJESTAD IMPERIAL":"V","PROFE":"V","ROJO":"V","JONATHAN":"V","LUCIO":"E","AGUSTÍN":"L","HMNO CANO":"V"}},{"num":30,"date":"Jue 25 Jun","local":"ECUADOR","visitor":"ALEMANIA","result":"x","predictions":{"IÑAKI":"E","MAO":"V","CAROS":"V","BAÑOS":"E","PINEDA":"V","IARF":"V","POTTER":"V","JOHAN":"V","LOKO":"E","SANTOS M":"V","CHAVITA":"L","AXEL":"E","MAJO":"V","DAVID R":"V","SALO":"E","SU MAJESTAD IMPERIAL":"V","PROFE":"E","ROJO":"V","JONATHAN":"E","LUCIO":"V","AGUSTÍN":"E","HMNO CANO":"E"}},{"num":31,"date":"Dom 14 Jun","local":"PAÍSES BAJOS","visitor":"JAPÓN","result":"x","predictions":{"IÑAKI":"L","MAO":"L","CAROS":"L","BAÑOS":"E","PINEDA":"L","IARF":"L","POTTER":"L","JOHAN":"V","LOKO":"V","SANTOS M":"L","CHAVITA":"L","AXEL":"E","MAJO":"V","DAVID R":"E","SALO":"E","SU MAJESTAD IMPERIAL":"E","PROFE":"L","ROJO":"V","JONATHAN":"L","LUCIO":"E","AGUSTÍN":"L","HMNO CANO":"E"}},{"num":32,"date":"Dom 14 Jun","local":"SUECIA","visitor":"TÚNEZ","result":"x","predictions":{"IÑAKI":"L","MAO":"L","CAROS":"E","BAÑOS":"L","PINEDA":"L","IARF":"L","POTTER":"L","JOHAN":"L","LOKO":"L","SANTOS M":"L","CHAVITA":"L","AXEL":"E","MAJO":"E","DAVID R":"L","SALO":"L","SU MAJESTAD IMPERIAL":"E","PROFE":"E","ROJO":"L","JONATHAN":"E","LUCIO":"L","AGUSTÍN":"L","HMNO CANO":"V"}},{"num":33,"date":"Sáb 20 Jun","local":"PAÍSES BAJOS","visitor":"SUECIA","result":"x","predictions":{"IÑAKI":"L","MAO":"L","CAROS":"L","BAÑOS":"V","PINEDA":"L","IARF":"L","POTTER":"L","JOHAN":"L","LOKO":"L","SANTOS M":"V","CHAVITA":"E","AXEL":"L","MAJO":"L","DAVID R":"L","SALO":"V","SU MAJESTAD IMPERIAL":"L","PROFE":"L","ROJO":"L","JONATHAN":"L","LUCIO":"E","AGUSTÍN":"L","HMNO CANO":"L"}},{"num":34,"date":"Sáb 20 Jun","local":"TÚNEZ","visitor":"JAPÓN","result":"x","predictions":{"IÑAKI":"V","MAO":"V","CAROS":"V","BAÑOS":"V","PINEDA":"V","IARF":"V","POTTER":"E","JOHAN":"V","LOKO":"V","SANTOS M":"V","CHAVITA":"V","AXEL":"V","MAJO":"V","DAVID R":"V","SALO":"V","SU MAJESTAD IMPERIAL":"V","PROFE":"V","ROJO":"V","JONATHAN":"V","LUCIO":"V","AGUSTÍN":"V","HMNO CANO":"V"}},{"num":35,"date":"Jue 25 Jun","local":"TÚNEZ","visitor":"PAÍSES BAJOS","result":"x","predictions":{"IÑAKI":"V","MAO":"V","CAROS":"V","BAÑOS":"V","PINEDA":"V","IARF":"V","POTTER":"V","JOHAN":"V","LOKO":"V","SANTOS M":"V","CHAVITA":"V","AXEL":"E","MAJO":"L","DAVID R":"V","SALO":"V","SU MAJESTAD IMPERIAL":"V","PROFE":"V","ROJO":"E","JONATHAN":"V","LUCIO":"V","AGUSTÍN":"V","HMNO CANO":"V"}},{"num":36,"date":"Jue 25 Jun","local":"JAPÓN","visitor":"SUECIA","result":"x","predictions":{"IÑAKI":"L","MAO":"L","CAROS":"L","BAÑOS":"L","PINEDA":"V","IARF":"V","POTTER":"E","JOHAN":"L","LOKO":"E","SANTOS M":"V","CHAVITA":"E","AXEL":"L","MAJO":"E","DAVID R":"L","SALO":"E","SU MAJESTAD IMPERIAL":"L","PROFE":"L","ROJO":"V","JONATHAN":"E","LUCIO":"E","AGUSTÍN":"L","HMNO CANO":"E"}},{"num":37,"date":"Lun 15 Jun","local":"BÉLGICA","visitor":"EGIPTO","result":"x","predictions":{"IÑAKI":"L","MAO":"L","CAROS":"L","BAÑOS":"L","PINEDA":"L","IARF":"L","POTTER":"L","JOHAN":"E","LOKO":"V","SANTOS M":"L","CHAVITA":"L","AXEL":"E","MAJO":"E","DAVID R":"V","SALO":"E","SU MAJESTAD IMPERIAL":"L","PROFE":"L","ROJO":"L","JONATHAN":"L","LUCIO":"L","AGUSTÍN":"L","HMNO CANO":"L"}},{"num":38,"date":"Lun 15 Jun","local":"IRÁN","visitor":"N. ZELANDA","result":"x","predictions":{"IÑAKI":"L","MAO":"V","CAROS":"V","BAÑOS":"L","PINEDA":"L","IARF":"V","POTTER":"L","JOHAN":"L","LOKO":"L","SANTOS M":"V","CHAVITA":"L","AXEL":"E","MAJO":"L","DAVID R":"E","SALO":"L","SU MAJESTAD IMPERIAL":"L","PROFE":"L","ROJO":"L","JONATHAN":"L","LUCIO":"E","AGUSTÍN":"L","HMNO CANO":"L"}},{"num":39,"date":"Dom 21 Jun","local":"BÉLGICA","visitor":"IRÁN","result":"x","predictions":{"IÑAKI":"L","MAO":"L","CAROS":"L","BAÑOS":"L","PINEDA":"L","IARF":"L","POTTER":"L","JOHAN":"E","LOKO":"L","SANTOS M":"L","CHAVITA":"L","AXEL":"L","MAJO":"E","DAVID R":"L","SALO":"E","SU MAJESTAD IMPERIAL":"L","PROFE":"L","ROJO":"E","JONATHAN":"L","LUCIO":"L","AGUSTÍN":"L","HMNO CANO":"L"}},{"num":40,"date":"Dom 21 Jun","local":"N. ZELANDA","visitor":"EGIPTO","result":"x","predictions":{"IÑAKI":"V","MAO":"L","CAROS":"L","BAÑOS":"E","PINEDA":"V","IARF":"V","POTTER":"V","JOHAN":"E","LOKO":"V","SANTOS M":"E","CHAVITA":"E","AXEL":"V","MAJO":"V","DAVID R":"V","SALO":"V","SU MAJESTAD IMPERIAL":"V","PROFE":"E","ROJO":"L","JONATHAN":"V","LUCIO":"L","AGUSTÍN":"V","HMNO CANO":"V"}},{"num":41,"date":"Vie 26 Jun","local":"N. ZELANDA","visitor":"BÉLGICA","result":"x","predictions":{"IÑAKI":"V","MAO":"V","CAROS":"V","BAÑOS":"V","PINEDA":"V","IARF":"V","POTTER":"V","JOHAN":"V","LOKO":"V","SANTOS M":"L","CHAVITA":"V","AXEL":"V","MAJO":"V","DAVID R":"V","SALO":"V","SU MAJESTAD IMPERIAL":"V","PROFE":"V","ROJO":"V","JONATHAN":"V","LUCIO":"E","AGUSTÍN":"V","HMNO CANO":"V"}},{"num":42,"date":"Vie 26 Jun","local":"EGIPTO","visitor":"IRÁN","result":"x","predictions":{"IÑAKI":"V","MAO":"E","CAROS":"E","BAÑOS":"E","PINEDA":"L","IARF":"E","POTTER":"E","JOHAN":"L","LOKO":"L","SANTOS M":"V","CHAVITA":"E","AXEL":"E","MAJO":"E","DAVID R":"L","SALO":"E","SU MAJESTAD IMPERIAL":"L","PROFE":"E","ROJO":"V","JONATHAN":"E","LUCIO":"V","AGUSTÍN":"E","HMNO CANO":"E"}},{"num":43,"date":"Lun 15 Jun","local":"ESPAÑA","visitor":"CABO VERDE","result":"x","predictions":{"IÑAKI":"L","MAO":"L","CAROS":"L","BAÑOS":"L","PINEDA":"L","IARF":"L","POTTER":"L","JOHAN":"L","LOKO":"L","SANTOS M":"L","CHAVITA":"L","AXEL":"L","MAJO":"L","DAVID R":"L","SALO":"L","SU MAJESTAD IMPERIAL":"L","PROFE":"L","ROJO":"L","JONATHAN":"L","LUCIO":"L","AGUSTÍN":"L","HMNO CANO":"L"}},{"num":44,"date":"Lun 15 Jun","local":"ARABIA SAUDITA","visitor":"URUGUAY","result":"x","predictions":{"IÑAKI":"V","MAO":"V","CAROS":"V","BAÑOS":"V","PINEDA":"V","IARF":"V","POTTER":"V","JOHAN":"V","LOKO":"E","SANTOS M":"V","CHAVITA":"V","AXEL":"E","MAJO":"V","DAVID R":"V","SALO":"V","SU MAJESTAD IMPERIAL":"V","PROFE":"V","ROJO":"V","JONATHAN":"V","LUCIO":"E","AGUSTÍN":"V","HMNO CANO":"V"}},{"num":45,"date":"Dom 21 Jun","local":"ESPAÑA","visitor":"ARABIA SAUDITA","result":"x","predictions":{"IÑAKI":"L","MAO":"L","CAROS":"L","BAÑOS":"L","PINEDA":"L","IARF":"L","POTTER":"L","JOHAN":"L","LOKO":"L","SANTOS M":"L","CHAVITA":"L","AXEL":"L","MAJO":"L","DAVID R":"L","SALO":"E","SU MAJESTAD IMPERIAL":"L","PROFE":"L","ROJO":"L","JONATHAN":"L","LUCIO":"L","AGUSTÍN":"L","HMNO CANO":"L"}},{"num":46,"date":"Dom 21 Jun","local":"URUGUAY","visitor":"CABO VERDE","result":"x","predictions":{"IÑAKI":"L","MAO":"L","CAROS":"L","BAÑOS":"E","PINEDA":"L","IARF":"L","POTTER":"L","JOHAN":"L","LOKO":"L","SANTOS M":"L","CHAVITA":"L","AXEL":"L","MAJO":"L","DAVID R":"L","SALO":"L","SU MAJESTAD IMPERIAL":"L","PROFE":"L","ROJO":"L","JONATHAN":"L","LUCIO":"L","AGUSTÍN":"L","HMNO CANO":"L"}},{"num":47,"date":"Vie 26 Jun","local":"CABO VERDE","visitor":"ARABIA SAUDITA","result":"x","predictions":{"IÑAKI":"L","MAO":"E","CAROS":"V","BAÑOS":"V","PINEDA":"V","IARF":"V","POTTER":"E","JOHAN":"E","LOKO":"E","SANTOS M":"E","CHAVITA":"E","AXEL":"E","MAJO":"L","DAVID R":"V","SALO":"V","SU MAJESTAD IMPERIAL":"V","PROFE":"V","ROJO":"E","JONATHAN":"E","LUCIO":"E","AGUSTÍN":"L","HMNO CANO":"E"}},{"num":48,"date":"Vie 26 Jun","local":"URUGUAY","visitor":"ESPAÑA","result":"x","predictions":{"IÑAKI":"L","MAO":"V","CAROS":"V","BAÑOS":"V","PINEDA":"V","IARF":"V","POTTER":"V","JOHAN":"V","LOKO":"L","SANTOS M":"V","CHAVITA":"E","AXEL":"L","MAJO":"L","DAVID R":"V","SALO":"V","SU MAJESTAD IMPERIAL":"E","PROFE":"V","ROJO":"L","JONATHAN":"V","LUCIO":"V","AGUSTÍN":"V","HMNO CANO":"E"}},{"num":49,"date":"Mar 16 Jun","local":"FRANCIA","visitor":"SENEGAL","result":"x","predictions":{"IÑAKI":"L","MAO":"L","CAROS":"L","BAÑOS":"L","PINEDA":"L","IARF":"L","POTTER":"L","JOHAN":"V","LOKO":"L","SANTOS M":"L","CHAVITA":"L","AXEL":"L","MAJO":"V","DAVID R":"L","SALO":"E","SU MAJESTAD IMPERIAL":"L","PROFE":"L","ROJO":"V","JONATHAN":"L","LUCIO":"L","AGUSTÍN":"L","HMNO CANO":"L"}},{"num":50,"date":"Mar 16 Jun","local":"IRAK","visitor":"NORUEGA","result":"x","predictions":{"IÑAKI":"V","MAO":"V","CAROS":"V","BAÑOS":"V","PINEDA":"L","IARF":"V","POTTER":"V","JOHAN":"V","LOKO":"V","SANTOS M":"V","CHAVITA":"V","AXEL":"E","MAJO":"L","DAVID R":"V","SALO":"V","SU MAJESTAD IMPERIAL":"V","PROFE":"V","ROJO":"V","JONATHAN":"V","LUCIO":"L","AGUSTÍN":"V","HMNO CANO":"V"}},{"num":51,"date":"Lun 22 Jun","local":"FRANCIA","visitor":"IRAK","result":"x","predictions":{"IÑAKI":"L","MAO":"L","CAROS":"L","BAÑOS":"L","PINEDA":"L","IARF":"L","POTTER":"L","JOHAN":"L","LOKO":"L","SANTOS M":"L","CHAVITA":"L","AXEL":"L","MAJO":"L","DAVID R":"L","SALO":"L","SU MAJESTAD IMPERIAL":"L","PROFE":"L","ROJO":"L","JONATHAN":"L","LUCIO":"L","AGUSTÍN":"L","HMNO CANO":"L"}},{"num":52,"date":"Lun 22 Jun","local":"NORUEGA","visitor":"SENEGAL","result":"x","predictions":{"IÑAKI":"L","MAO":"L","CAROS":"L","BAÑOS":"E","PINEDA":"V","IARF":"L","POTTER":"L","JOHAN":"E","LOKO":"E","SANTOS M":"L","CHAVITA":"E","AXEL":"V","MAJO":"E","DAVID R":"L","SALO":"E","SU MAJESTAD IMPERIAL":"E","PROFE":"V","ROJO":"V","JONATHAN":"L","LUCIO":"E","AGUSTÍN":"L","HMNO CANO":"E"}},{"num":53,"date":"Vie 26 Jun","local":"NORUEGA","visitor":"FRANCIA","result":"x","predictions":{"IÑAKI":"V","MAO":"V","CAROS":"V","BAÑOS":"V","PINEDA":"V","IARF":"V","POTTER":"V","JOHAN":"V","LOKO":"L","SANTOS M":"V","CHAVITA":"V","AXEL":"V","MAJO":"E","DAVID R":"L","SALO":"V","SU MAJESTAD IMPERIAL":"V","PROFE":"V","ROJO":"V","JONATHAN":"E","LUCIO":"V","AGUSTÍN":"V","HMNO CANO":"E"}},{"num":54,"date":"Vie 26 Jun","local":"SENEGAL","visitor":"IRAK","result":"x","predictions":{"IÑAKI":"L","MAO":"L","CAROS":"L","BAÑOS":"V","PINEDA":"V","IARF":"L","POTTER":"E","JOHAN":"E","LOKO":"L","SANTOS M":"L","CHAVITA":"L","AXEL":"E","MAJO":"E","DAVID R":"L","SALO":"L","SU MAJESTAD IMPERIAL":"L","PROFE":"L","ROJO":"L","JONATHAN":"L","LUCIO":"E","AGUSTÍN":"E","HMNO CANO":"L"}},{"num":55,"date":"Mar 16 Jun","local":"ARGENTINA","visitor":"ARGELIA","result":"x","predictions":{"IÑAKI":"L","MAO":"L","CAROS":"L","BAÑOS":"L","PINEDA":"L","IARF":"L","POTTER":"L","JOHAN":"L","LOKO":"L","SANTOS M":"L","CHAVITA":"L","AXEL":"L","MAJO":"L","DAVID R":"L","SALO":"L","SU MAJESTAD IMPERIAL":"L","PROFE":"L","ROJO":"V","JONATHAN":"L","LUCIO":"E","AGUSTÍN":"L","HMNO CANO":"L"}},{"num":56,"date":"Mar 16 Jun","local":"AUSTRIA","visitor":"JORDANIA","result":"x","predictions":{"IÑAKI":"L","MAO":"L","CAROS":"L","BAÑOS":"L","PINEDA":"L","IARF":"L","POTTER":"L","JOHAN":"L","LOKO":"L","SANTOS M":"E","CHAVITA":"L","AXEL":"E","MAJO":"L","DAVID R":"L","SALO":"E","SU MAJESTAD IMPERIAL":"L","PROFE":"L","ROJO":"V","JONATHAN":"L","LUCIO":"E","AGUSTÍN":"L","HMNO CANO":"L"}},{"num":57,"date":"Lun 22 Jun","local":"ARGENTINA","visitor":"AUSTRIA","result":"x","predictions":{"IÑAKI":"L","MAO":"L","CAROS":"L","BAÑOS":"L","PINEDA":"L","IARF":"L","POTTER":"L","JOHAN":"L","LOKO":"L","SANTOS M":"L","CHAVITA":"L","AXEL":"L","MAJO":"L","DAVID R":"L","SALO":"L","SU MAJESTAD IMPERIAL":"L","PROFE":"L","ROJO":"V","JONATHAN":"L","LUCIO":"L","AGUSTÍN":"L","HMNO CANO":"L"}},{"num":58,"date":"Lun 22 Jun","local":"JORDANIA","visitor":"ARGELIA","result":"x","predictions":{"IÑAKI":"L","MAO":"V","CAROS":"V","BAÑOS":"V","PINEDA":"V","IARF":"V","POTTER":"V","JOHAN":"V","LOKO":"L","SANTOS M":"E","CHAVITA":"V","AXEL":"E","MAJO":"V","DAVID R":"V","SALO":"V","SU MAJESTAD IMPERIAL":"V","PROFE":"V","ROJO":"E","JONATHAN":"E","LUCIO":"E","AGUSTÍN":"V","HMNO CANO":"V"}},{"num":59,"date":"Sáb 27 Jun","local":"ARGELIA","visitor":"AUSTRIA","result":"x","predictions":{"IÑAKI":"V","MAO":"V","CAROS":"V","BAÑOS":"E","PINEDA":"V","IARF":"L","POTTER":"E","JOHAN":"E","LOKO":"V","SANTOS M":"V","CHAVITA":"E","AXEL":"E","MAJO":"L","DAVID R":"V","SALO":"V","SU MAJESTAD IMPERIAL":"V","PROFE":"E","ROJO":"L","JONATHAN":"V","LUCIO":"V","AGUSTÍN":"E","HMNO CANO":"E"}},{"num":60,"date":"Sáb 27 Jun","local":"JORDANIA","visitor":"ARGENTINA","result":"x","predictions":{"IÑAKI":"V","MAO":"V","CAROS":"V","BAÑOS":"E","PINEDA":"V","IARF":"V","POTTER":"V","JOHAN":"V","LOKO":"V","SANTOS M":"V","CHAVITA":"V","AXEL":"V","MAJO":"V","DAVID R":"V","SALO":"V","SU MAJESTAD IMPERIAL":"V","PROFE":"V","ROJO":"L","JONATHAN":"V","LUCIO":"V","AGUSTÍN":"V","HMNO CANO":"V"}},{"num":61,"date":"Mié 17 Jun","local":"PORTUGAL","visitor":"R.D. CONGO","result":"x","predictions":{"IÑAKI":"L","MAO":"L","CAROS":"L","BAÑOS":"L","PINEDA":"L","IARF":"L","POTTER":"L","JOHAN":"L","LOKO":"L","SANTOS M":"L","CHAVITA":"L","AXEL":"L","MAJO":"E","DAVID R":"L","SALO":"L","SU MAJESTAD IMPERIAL":"L","PROFE":"L","ROJO":"V","JONATHAN":"L","LUCIO":"L","AGUSTÍN":"L","HMNO CANO":"L"}},{"num":62,"date":"Mié 17 Jun","local":"UZBEKISTÁN","visitor":"COLOMBIA","result":"x","predictions":{"IÑAKI":"V","MAO":"V","CAROS":"V","BAÑOS":"V","PINEDA":"V","IARF":"V","POTTER":"V","JOHAN":"V","LOKO":"V","SANTOS M":"V","CHAVITA":"V","AXEL":"V","MAJO":"V","DAVID R":"V","SALO":"V","SU MAJESTAD IMPERIAL":"V","PROFE":"V","ROJO":"L","JONATHAN":"V","LUCIO":"E","AGUSTÍN":"V","HMNO CANO":"V"}},{"num":63,"date":"Mar 23 Jun","local":"PORTUGAL","visitor":"UZBEKISTÁN","result":"x","predictions":{"IÑAKI":"L","MAO":"L","CAROS":"L","BAÑOS":"L","PINEDA":"L","IARF":"L","POTTER":"L","JOHAN":"L","LOKO":"L","SANTOS M":"L","CHAVITA":"L","AXEL":"L","MAJO":"L","DAVID R":"L","SALO":"L","SU MAJESTAD IMPERIAL":"L","PROFE":"L","ROJO":"V","JONATHAN":"L","LUCIO":"E","AGUSTÍN":"L","HMNO CANO":"L"}},{"num":64,"date":"Mar 23 Jun","local":"COLOMBIA","visitor":"R.D. CONGO","result":"x","predictions":{"IÑAKI":"L","MAO":"L","CAROS":"L","BAÑOS":"L","PINEDA":"L","IARF":"L","POTTER":"L","JOHAN":"L","LOKO":"L","SANTOS M":"L","CHAVITA":"L","AXEL":"E","MAJO":"L","DAVID R":"L","SALO":"E","SU MAJESTAD IMPERIAL":"L","PROFE":"L","ROJO":"E","JONATHAN":"L","LUCIO":"L","AGUSTÍN":"L","HMNO CANO":"L"}},{"num":65,"date":"Sáb 27 Jun","local":"COLOMBIA","visitor":"PORTUGAL","result":"x","predictions":{"IÑAKI":"V","MAO":"E","CAROS":"E","BAÑOS":"V","PINEDA":"V","IARF":"V","POTTER":"E","JOHAN":"V","LOKO":"E","SANTOS M":"L","CHAVITA":"E","AXEL":"E","MAJO":"V","DAVID R":"V","SALO":"E","SU MAJESTAD IMPERIAL":"E","PROFE":"V","ROJO":"L","JONATHAN":"V","LUCIO":"E","AGUSTÍN":"V","HMNO CANO":"L"}},{"num":66,"date":"Sáb 27 Jun","local":"R.D. CONGO","visitor":"UZBEKISTÁN","result":"x","predictions":{"IÑAKI":"L","MAO":"L","CAROS":"L","BAÑOS":"E","PINEDA":"L","IARF":"E","POTTER":"E","JOHAN":"V","LOKO":"L","SANTOS M":"E","CHAVITA":"L","AXEL":"E","MAJO":"E","DAVID R":"V","SALO":"E","SU MAJESTAD IMPERIAL":"V","PROFE":"L","ROJO":"E","JONATHAN":"L","LUCIO":"E","AGUSTÍN":"E","HMNO CANO":"V"}},{"num":67,"date":"Mié 17 Jun","local":"INGLATERRA","visitor":"CROACIA","result":"x","predictions":{"IÑAKI":"L","MAO":"L","CAROS":"E","BAÑOS":"L","PINEDA":"V","IARF":"L","POTTER":"L","JOHAN":"L","LOKO":"E","SANTOS M":"L","CHAVITA":"L","AXEL":"L","MAJO":"L","DAVID R":"L","SALO":"L","SU MAJESTAD IMPERIAL":"L","PROFE":"E","ROJO":"L","JONATHAN":"E","LUCIO":"E","AGUSTÍN":"E","HMNO CANO":"V"}},{"num":68,"date":"Mié 17 Jun","local":"GHANA","visitor":"PANAMÁ","result":"x","predictions":{"IÑAKI":"V","MAO":"L","CAROS":"L","BAÑOS":"L","PINEDA":"V","IARF":"L","POTTER":"E","JOHAN":"L","LOKO":"L","SANTOS M":"E","CHAVITA":"L","AXEL":"V","MAJO":"E","DAVID R":"L","SALO":"L","SU MAJESTAD IMPERIAL":"L","PROFE":"V","ROJO":"V","JONATHAN":"L","LUCIO":"L","AGUSTÍN":"V","HMNO CANO":"V"}},{"num":69,"date":"Mar 23 Jun","local":"INGLATERRA","visitor":"GHANA","result":"x","predictions":{"IÑAKI":"L","MAO":"L","CAROS":"L","BAÑOS":"L","PINEDA":"L","IARF":"L","POTTER":"L","JOHAN":"L","LOKO":"L","SANTOS M":"L","CHAVITA":"L","AXEL":"E","MAJO":"E","DAVID R":"L","SALO":"L","SU MAJESTAD IMPERIAL":"L","PROFE":"L","ROJO":"V","JONATHAN":"L","LUCIO":"L","AGUSTÍN":"L","HMNO CANO":"L"}},{"num":70,"date":"Mar 23 Jun","local":"PANAMÁ","visitor":"CROACIA","result":"x","predictions":{"IÑAKI":"V","MAO":"V","CAROS":"V","BAÑOS":"V","PINEDA":"V","IARF":"V","POTTER":"V","JOHAN":"V","LOKO":"V","SANTOS M":"V","CHAVITA":"V","AXEL":"E","MAJO":"V","DAVID R":"V","SALO":"V","SU MAJESTAD IMPERIAL":"V","PROFE":"V","ROJO":"L","JONATHAN":"V","LUCIO":"V","AGUSTÍN":"V","HMNO CANO":"V"}},{"num":71,"date":"Sáb 27 Jun","local":"PANAMÁ","visitor":"INGLATERRA","result":"x","predictions":{"IÑAKI":"V","MAO":"V","CAROS":"V","BAÑOS":"V","PINEDA":"V","IARF":"V","POTTER":"V","JOHAN":"V","LOKO":"V","SANTOS M":"V","CHAVITA":"V","AXEL":"V","MAJO":"V","DAVID R":"V","SALO":"V","SU MAJESTAD IMPERIAL":"V","PROFE":"V","ROJO":"L","JONATHAN":"V","LUCIO":"V","AGUSTÍN":"V","HMNO CANO":"V"}},{"num":72,"date":"Sáb 27 Jun","local":"CROACIA","visitor":"GHANA","result":"x","predictions":{"IÑAKI":"L","MAO":"L","CAROS":"E","BAÑOS":"V","PINEDA":"L","IARF":"L","POTTER":"L","JOHAN":"E","LOKO":"E","SANTOS M":"L","CHAVITA":"E","AXEL":"E","MAJO":"E","DAVID R":"V","SALO":"L","SU MAJESTAD IMPERIAL":"E","PROFE":"L","ROJO":"V","JONATHAN":"L","LUCIO":"E","AGUSTÍN":"L","HMNO CANO":"L"}}]};

const P = DATA.participants;
const MEDALS = ["🥇","🥈","🥉"];
const RC = { L:"#22c55e", E:"#f59e0b", V:"#3b82f6" };
const LABEL_RESULT = { L:"Local", E:"Empate", V:"Visita" };
const LS_KEY = "quiniela_mundial_2026_results";

function loadFromLS() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch { return {}; }
}

function saveToLS(data) {
  try { localStorage.setItem(LS_KEY, JSON.stringify(data)); } catch {}
}

function calcScores(realResults) {
  // scores_init ya incluye los aciertos de todos los partidos con resultado fijo.
  // Solo sumamos los partidos pendientes ("x") que el usuario ingresa manualmente.
  const s = { ...DATA.scores_init };
  for (const g of DATA.games) {
    if (g.result !== "x") continue; // ya contado en scores_init
    const r = realResults[g.num];
    if (!r) continue;
    for (const p of P) {
      if (g.predictions[p] === r) s[p] = (s[p] || 0) + 1;
    }
  }
  return s;
}

export default function App() {
  const [realResults, setRealResults] = useState(() => loadFromLS());
  const [activeGame, setActiveGame] = useState(null);
  const [tab, setTab] = useState("ranking");

  // Persist to localStorage whenever realResults changes
  useEffect(() => {
    saveToLS(realResults);
  }, [realResults]);

  const allScores = useMemo(() => calcScores(realResults), [realResults]);
  const ranking = useMemo(() =>
    [...P].map(p => ({ name: p, score: allScores[p] || 0 }))
      .sort((a, b) => b.score - a.score),
    [allScores]
  );

  // Separate games: those with a fixed result and those that are pending ("x")
  const fixedGames = DATA.games.filter(g => g.result !== "x");
  const pendingGames = DATA.games.filter(g => g.result === "x");

  // Count how many pending games have a real result entered
  const enteredCount = pendingGames.filter(g => realResults[g.num]).length;
  const totalConfirmed = fixedGames.length + enteredCount;
  const maxScore = ranking[0]?.score || 1;

  // Group pending games by date
  const byDate = {};
  pendingGames.forEach(g => {
    if (!byDate[g.date]) byDate[g.date] = [];
    byDate[g.date].push(g);
  });

  const setResult = (num, val) => {
    setRealResults(prev => {
      const next = { ...prev };
      if (next[num] === val) delete next[num]; // toggle off
      else next[num] = val;
      return next;
    });
    setActiveGame(null);
  };

  const clearAll = () => {
    setRealResults({});
    setActiveGame(null);
  };

  return (
    <div style={{ fontFamily:"'Inter',sans-serif", background:"#080c14", minHeight:"100vh", color:"#e2e8f0", maxWidth:480, margin:"0 auto" }}>

      {/* HEADER */}
      <div style={{ background:"linear-gradient(160deg,#0d1a2e,#050a10)", padding:"18px 16px 0", borderBottom:"1px solid #0f2040" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:12 }}>
          <div style={{ fontSize:32 }}>⚽</div>
          <div>
            <div style={{ fontSize:18, fontWeight:800, color:"#fff", letterSpacing:"-0.5px", lineHeight:1 }}>QUINIELA MUNDIAL 2026</div>
            <div style={{ fontSize:11, color:"#3b82f6", fontWeight:600, letterSpacing:1, textTransform:"uppercase", marginTop:2 }}>Tablero de resultados en vivo</div>
          </div>
        </div>

        {/* Progress bar */}
        <div style={{ marginBottom:10 }}>
          <div style={{ display:"flex", justifyContent:"space-between", fontSize:11, color:"#475569", marginBottom:5 }}>
            <span>Partidos registrados</span>
            <span style={{ color:"#fff", fontWeight:700 }}>{totalConfirmed} / 72</span>
          </div>
          <div style={{ background:"#0f2040", borderRadius:6, height:8, overflow:"hidden" }}>
            <div style={{ width:`${(totalConfirmed/72)*100}%`, height:"100%", background:"linear-gradient(90deg,#3b82f6,#06b6d4)", borderRadius:6, transition:"width 0.4s" }}/>
          </div>
          <div style={{ display:"flex", gap:14, marginTop:6 }}>
            <Chip label="✅ Jugados" val={fixedGames.length} color="#22c55e"/>
            <Chip label="📝 Ingresados" val={enteredCount} color="#3b82f6"/>
            <Chip label="⏳ Pendientes" val={pendingGames.length - enteredCount} color="#475569"/>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display:"flex", gap:0 }}>
          {[["ranking","🏆 Ranking"],["partidos","📋 Partidos"]].map(([k,lbl]) => (
            <button key={k} onClick={()=>setTab(k)} style={{
              flex:1, padding:"10px 0", background:"none", border:"none", cursor:"pointer",
              fontSize:13, fontWeight:700, color: tab===k?"#3b82f6":"#475569",
              borderBottom: tab===k?"2px solid #3b82f6":"2px solid transparent",
              transition:"color 0.15s"
            }}>{lbl}</button>
          ))}
        </div>
      </div>

      {/* RANKING TAB */}
      {tab === "ranking" && (
        <div style={{ padding:"14px 12px" }}>
          <div style={{ fontSize:11, color:"#334155", textTransform:"uppercase", letterSpacing:1, marginBottom:10 }}>
            Tabla de posiciones · {totalConfirmed} partidos · 1 pto por acierto
          </div>
          {ranking.map((item, i) => {
            const pct = (item.score / maxScore) * 100;
            const gained = item.score - DATA.scores_init[item.name];
            const isTop = i < 3;
            const medalColor = isTop ? ["#FFD700","#C0C0C0","#CD7F32"][i] : null;
            return (
              <div key={item.name} style={{
                display:"flex", alignItems:"center", gap:10,
                padding:"10px 12px", marginBottom:5,
                background: isTop ? "#0d1a2e" : "#0b0f1a",
                borderRadius:10,
                border: `1px solid ${isTop ? "#0f2a50" : "#111827"}`,
              }}>
                <div style={{ width:26, textAlign:"center", fontSize: isTop?18:12, fontWeight:700, color: medalColor||"#334155", flexShrink:0 }}>
                  {isTop ? MEDALS[i] : i+1}
                </div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontSize:13, fontWeight:700, color: isTop?"#f1f5f9":"#94a3b8", marginBottom:4, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>
                    {item.name}
                  </div>
                  <div style={{ background:"#0f172a", borderRadius:4, height:5 }}>
                    <div style={{ width:`${pct}%`, height:"100%", background: medalColor||"#1e3a5f", borderRadius:4, transition:"width 0.3s" }}/>
                  </div>
                </div>
                <div style={{ textAlign:"right", flexShrink:0 }}>
                  <div style={{ fontSize:20, fontWeight:800, color: medalColor||"#475569", lineHeight:1 }}>{item.score}</div>
                  <div style={{ fontSize:10, color:"#22c55e", fontWeight:600 }}>+{gained >= 0 ? gained : 0}</div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* PARTIDOS TAB */}
      {tab === "partidos" && (
        <div style={{ padding:"14px 12px" }}>
          {enteredCount > 0 && (
            <button onClick={clearAll} style={{ width:"100%", padding:"9px", marginBottom:12, background:"#0f172a", border:"1px solid #1e293b", borderRadius:8, color:"#64748b", cursor:"pointer", fontSize:12, fontWeight:700 }}>
              ✕ Borrar todos los resultados ingresados
            </button>
          )}

          {Object.entries(byDate).map(([date, games]) => (
            <div key={date} style={{ marginBottom:18 }}>
              <div style={{ fontSize:11, fontWeight:800, color:"#3b82f6", textTransform:"uppercase", letterSpacing:1.5, marginBottom:8, paddingBottom:5, borderBottom:"1px solid #0f2040" }}>
                {date}
              </div>
              {(games as any[]).map((g: any) => {
                const chosen = realResults[g.num];
                const isDone = !!chosen;
                const isActive = activeGame === g.num;

                return (
                  <div key={g.num} style={{ marginBottom:8 }}>
                    {/* Match card */}
                    <div
                      onClick={() => setActiveGame(isActive ? null : g.num)}
                      style={{
                        padding:"11px 13px", borderRadius:10, cursor:"pointer",
                        background: isDone ? "#0d1f12" : isActive ? "#0d1a2e" : "#0b0f1a",
                        border: `1px solid ${isDone ? "#14532d" : isActive ? "#1e3a5f" : "#111827"}`,
                        transition:"all 0.15s"
                      }}>
                      <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                        <span style={{ fontSize:10, color:"#334155", fontWeight:700, width:22 }}>#{g.num}</span>
                        <div style={{ flex:1 }}>
                          <div style={{ display:"flex", alignItems:"center", gap:6, fontSize:12, fontWeight:600 }}>
                            <span style={{ color:"#94a3b8" }}>{g.local}</span>
                            <span style={{ color:"#334155", fontSize:10 }}>vs</span>
                            <span style={{ color:"#94a3b8" }}>{g.visitor}</span>
                          </div>
                        </div>
                        {isDone ? (
                          <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                            <span style={{ background:RC[chosen], color:"#fff", fontWeight:800, fontSize:11, padding:"3px 8px", borderRadius:6 }}>
                              {chosen === "L" ? `🏠 ${g.local.split(" ")[0]}` : chosen === "V" ? `✈️ ${g.visitor.split(" ")[0]}` : "🤝 Empate"}
                            </span>
                            <span style={{ color:"#22c55e", fontSize:14 }}>✓</span>
                          </div>
                        ) : (
                          <span style={{ color:"#334155", fontSize:18 }}>{isActive ? "▲" : "▼"}</span>
                        )}
                      </div>
                    </div>

                    {/* Result selector - expanded */}
                    {isActive && (
                      <div style={{ display:"flex", gap:6, marginTop:4, padding:"0 2px" }}>
                        {[
                          ["L", `🏠 ${g.local}`],
                          ["E", "🤝 Empate"],
                          ["V", `✈️ ${g.visitor}`]
                        ].map(([val, lbl]) => (
                          <button key={val} onClick={() => setResult(g.num, val)} style={{
                            flex:1, padding:"10px 4px", borderRadius:8, border:"none", cursor:"pointer",
                            fontWeight:700, fontSize:11, textAlign:"center", lineHeight:1.3,
                            background: chosen===val ? RC[val] : "#0f172a",
                            color: chosen===val ? "#fff" : "#475569",
                            transition:"all 0.15s"
                          }}>
                            {lbl}
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Who benefits preview - show when result is selected */}
                    {isDone && (
                      <div style={{ marginTop:4, padding:"8px 12px", background:"#080c14", borderRadius:8, border:"1px solid #0f172a" }}>
                        <div style={{ fontSize:10, color:"#334155", marginBottom:5, fontWeight:700, textTransform:"uppercase", letterSpacing:1 }}>
                          Aciertos · {P.filter(p => g.predictions[p] === chosen).length} participantes
                        </div>
                        <div style={{ display:"flex", flexWrap:"wrap", gap:4 }}>
                          {P.filter(p => g.predictions[p] === chosen).map(p => (
                            <span key={p} style={{ fontSize:10, fontWeight:700, background:"#0d1a2e", color:"#3b82f6", padding:"2px 7px", borderRadius:5 }}>
                              {p}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}

          {pendingGames.length === 0 && (
            <div style={{ textAlign:"center", padding:"40px 0", color:"#334155", fontSize:13 }}>
              No hay partidos pendientes
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function Chip({ label, val, color }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:4 }}>
      <span style={{ fontSize:11, color:"#334155" }}>{label}</span>
      <span style={{ fontSize:11, fontWeight:800, color }}>{val}</span>
    </div>
  );
}